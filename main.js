//~ Assignment 2 ~//

const pathModule = require("node:path");
const { EventEmitter } = require("node:events");
const event = new EventEmitter();
const fs = require("node:fs");
const os = require("node:os");

//^* 1-
function getCurrentFileAndDir() {
  console.log({ File: __filename, Dir: __dirname });
}
getCurrentFileAndDir();

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 2-
function getFileName(path) {
  return pathModule.basename(path);
}
console.log(getFileName("/user/files/report.pdf"));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 3-
function buildPath(obj = { dir: "Desktop", name: "main", ext: ".js" }) {
  return pathModule.format(obj);
}
console.log(buildPath({ dir: "folder", name: "app", ext: ".js" }));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 4-
function getFileExtension(path) {
  return pathModule.extname(path);
}
console.log(getFileExtension("/docs/readme.md"));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 5-
function getObjectFromStringPath(path) {
  return pathModule.parse(path);
}
let { name, ext } = getObjectFromStringPath("/home/app/main.js");
console.log({ Name: name, Ext: ext });

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 6-
function checkIsAbsolute(path) {
  return pathModule.isAbsolute(path);
}
console.log(checkIsAbsolute("/home/user/file.txt"));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 7-
function mergeSegments(...segments) {
  return pathModule.join(...segments);
}
console.log(mergeSegments("src", "components", "App.js"));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 8-
function resolveRelToAbs(relativePath) {
  return pathModule.resolve(relativePath);
}
console.log(resolveRelToAbs("./index.js"));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 9-
function joinPaths(path1, path2) {
  return pathModule.join(path1, path2);
}
console.log(joinPaths("/folder1", "folder2/file.txt"));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 10-
const testAbsolutePath = pathModule.resolve("./FS/file.txt");
function deleteFileAsync(absPath) {
  fs.unlink(absPath, (error) => {
    if (error) {
      console.log(`${error}`);
    } else {
      console.log(`The ${pathModule.basename(testAbsolutePath)} is deleted.`);
    }
  });
}
deleteFileAsync(testAbsolutePath);

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 11-
function createFolderSync(path) {
  try {
    fs.mkdirSync(path);
    console.log("Folder Created Successfully");
  } catch (error) {
    console.log(` ${error}`);
  }
}
createFolderSync("FS/src");

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 12-
event.on("start", () => {
  console.log("Welcome event triggered!");
});
event.emit("start");

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 13-
event.on("login", (userName) => {
  console.log(`User logged in: ${userName}`);
});
event.emit("login", "Ahmed");

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 14-
const notesAbsolutePath1 = pathModule.resolve("./FS/notes.txt");
try {
  let data = fs.readFileSync(notesAbsolutePath1, { encoding: "utf-8" });
  console.log(data);
} catch (error) {
  console.log(`${error}`);
}

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 15-
const asyncAbsolutePath = pathModule.resolve("./FS/async.txt");
fs.writeFile(asyncAbsolutePath, "Async save", { flag: "w" }, (err) => {
  if (err) {
    console.log(`${err}`);
  } else {
    console.log("Wrote in file successfully");
  }
});

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 16-
const notesAbsolutePath2 = pathModule.resolve("./FS/notes.txt");
console.log(fs.existsSync(notesAbsolutePath2));

//? ****************************************************** ?//
//? ****************************************************** ?//

//^* 17-
function osPlatformAndCPU() {
  return { Platform: os.platform(), Arch: os.arch() };
}
console.log(osPlatformAndCPU());
