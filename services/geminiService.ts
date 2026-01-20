import { GoogleGenAI, Type } from "@google/genai";
import type { AuditReport } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const vulnerabilitySchema = {
  type: Type.OBJECT,
  properties: {
    scanTarget: { type: Type.STRING, description: 'A descriptive name for the scan, e.g., "react@18.2.0" or the project name from package.json.' },
    vulnerabilities: {
      type: Type.ARRAY,
      description: 'A list of found vulnerabilities. If none, return an empty array.',
      items: {
        type: Type.OBJECT,
        properties: {
          packageName: { type: Type.STRING, description: 'The name of the vulnerable package.' },
          versionRange: { type: Type.STRING, description: 'The version range specified in the project for this dependency.' },
          title: { type: Type.STRING, description: 'A short title for the vulnerability, e.g., "Regular Expression Denial of Service".' },
          severity: { type: Type.STRING, description: "Severity level: 'Critical', 'High', 'Moderate', or 'Low'." },
          cveIds: {
            type: Type.ARRAY,
            description: 'List of CVE identifiers related to this vulnerability, e.g., ["CVE-2023-1234"].',
            items: { type: Type.STRING }
          },
          affectedVersions: { type: Type.STRING, description: 'The range of versions affected by this vulnerability, e.g., "< 1.2.3".' },
          patchedIn: { type: Type.STRING, aedescription: 'The version in which this vulnerability is patched, e.g., ">= 1.2.3".' },
          overview: { type: Type.STRING, description: 'A detailed overview of the vulnerability.' },
          recommendation: { type: Type.STRING, description: 'Recommended action to mitigate the vulnerability, e.g., "Upgrade to version 1.2.3 or later".' }
        },
        required: ['packageName', 'versionRange', 'title', 'severity', 'cveIds', 'affectedVersions', 'patchedIn', 'overview', 'recommendation']
      }
    }
  },
  required: ['scanTarget', 'vulnerabilities']
};


export const fetchVulnerabilities = async (
  details: { packageName: string; version?: string } | { fileContent: string }
): Promise<AuditReport> => {
  let prompt: string;

  if ('fileContent' in details) {
    prompt = `
      Act as an expert cybersecurity analyst. Analyze the dependencies (both "dependencies" and "devDependencies") 
      listed in the following package.json file content for known security vulnerabilities. 
      For each vulnerability found, provide details including the vulnerable package name, the version range specified in the project, 
      a title, severity, affected versions, patch information, an overview, and a recommendation.
      If the package.json seems invalid, or you cannot find any information, return a report with an empty vulnerabilities array. 
      For the scanTarget, use the "name" field from the package.json, or "Project Scan" if it's not available.
      Here is the package.json content:
      ---
      ${details.fileContent}
      ---
    `;
  } else {
    const targetVersion = details.version || 'latest';
    prompt = `
      Analyze the npm package "${details.packageName}" at version "${targetVersion}" for known security vulnerabilities.
      Act as an expert cybersecurity analyst providing a vulnerability report.
      The report should contain a list of vulnerabilities.
      If the package or version does not exist, or you cannot find any information,
      return a report with an empty vulnerabilities array. The scanTarget should be "${details.packageName}@${targetVersion}".
    `;
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
        responseSchema: vulnerabilitySchema,
        temperature: 0.1,
      },
    });
    
    const jsonText = response.text.trim();
    if (!jsonText) {
        throw new Error("Received an empty response from the model.");
    }

    const report = JSON.parse(jsonText) as AuditReport;
    return report;

  } catch (error) {
    console.error("Error fetching vulnerabilities:", error);
    if (error instanceof SyntaxError) {
       throw new Error("Failed to parse the response from the AI model. The format might be invalid.");
    }
    throw new Error("Failed to fetch vulnerability data from the AI model.");
  }
};
