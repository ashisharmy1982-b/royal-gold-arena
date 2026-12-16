import { readFile, writeFile } from "node:fs/promises";

const variablesPath = "android/variables.gradle";
let variables = await readFile(variablesPath, "utf8");
if (!/minSdkVersion\s*=\s*29/.test(variables)) {
  if (!/minSdkVersion\s*=\s*\d+/.test(variables)) throw new Error("Could not find minSdkVersion in variables.gradle");
  variables = variables.replace(/minSdkVersion\s*=\s*\d+/, "minSdkVersion = 29");
  await writeFile(variablesPath, variables);
}

const manifestPath = "android/app/src/main/AndroidManifest.xml";
let manifest = await readFile(manifestPath, "utf8");
if (!manifest.includes('android:host="auth-callback"')) {
  const activity = /(<activity\b[^>]*android:name="\.MainActivity"[^>]*>)([\s\S]*?)(<\/activity>)/;
  if (!activity.test(manifest)) throw new Error("Could not find MainActivity in AndroidManifest.xml");
  manifest = manifest.replace(activity, (match, open, body, close) => {
    const singleTask = open.includes("android:launchMode=") ? open : open.replace(/>$/, ' android:launchMode="singleTask">');
    const deepLink = [
      "            <intent-filter>",
      "                <action android:name=\"android.intent.action.VIEW\" />",
      "                <category android:name=\"android.intent.category.DEFAULT\" />",
      "                <category android:name=\"android.intent.category.BROWSABLE\" />",
      "                <data android:scheme=\"com.royalgoldarena.app\" android:host=\"auth-callback\" />",
      "            </intent-filter>"
    ].join("\n");
    return singleTask + body + "\n" + deepLink + "\n" + close;
  });
  await writeFile(manifestPath, manifest);
}
console.log("Android minSdkVersion set to 29 and Google OAuth deep link configured.");