import fs from 'fs'
export const utillsBackService = {
    readJsonFile,
    writeJsonFile,
}

function readJsonFile(path) {
    const str = fs.readFileSync(path, 'utf8')
    const json = JSON.parse(str)
    return json
}

function writeJsonFile(path, json) {
    const data = JSON.stringify(json, null, 4)
    return new Promise((resolve, reject) => {
        fs.writeFile(path, data, err => {
            if (err) reject(err)
            else resolve()
        })
    })
}