from flask import Flask, request, jsonify
from flask_cors import CORS
import subprocess
import os
import json
import shutil
import subprocess
import shutil
import os
import json
import tempfile
from flask import Flask, request, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route("/api/audit", methods=["POST"])
def audit_package():
    try:
        data = request.get_json()

        base_dir = os.getcwd()
        tmpdir = os.path.join(base_dir, "temp-audit")

        if os.path.exists(tmpdir):
            shutil.rmtree(tmpdir)
        os.mkdir(tmpdir)

        if "dependencies" in data:
            package_json = data


        else:
            package_name = data.get("packageName")
            version = data.get("version", "")

            if not package_name:
                return jsonify({"error": "Package name is required"}), 400

            package_json = {
                "name": "temp-audit",
                "version": "1.0.0",
                "dependencies": {package_name: version or "latest"}
            }

        # 🔹 Save package.json to temp directory
        package_path = os.path.join(tmpdir, "package.json")
        with open(package_path, "w") as f:
            json.dump(package_json, f, indent=2)

        NPM_PATH = r"C:\Program Files\nodejs\npm.cmd"


        cmds = [
            [NPM_PATH, "install", "--package-lock-only"],
            [NPM_PATH, "audit", "--json"]
        ]


        results = {}
        for cmd in cmds:
            process = subprocess.run(
                cmd,
                cwd=tmpdir,
                capture_output=True,
                text=True,
                shell=True 
            )
            results[" ".join(cmd)] = {
                "stdout": process.stdout,
                "stderr": process.stderr,
                "returncode": process.returncode
            }

        audit_output = results.get(f"{NPM_PATH} audit --json", {}).get("stdout", "")
        try:
            audit_data = json.loads(audit_output)
            print(audit_data)
        except Exception:
            audit_data = {"error": "Failed to parse audit output", "raw": audit_output}

        return jsonify({
            "audit": audit_data
        })



    except Exception as e:
        import traceback
        print("❌ Exception Traceback:\n", traceback.format_exc())
        return jsonify({
            "error": str(e),
            "trace": traceback.format_exc()
        }), 500


if __name__ == "__main__":
    app.run(debug=True, port=7894, use_reloader=False)
