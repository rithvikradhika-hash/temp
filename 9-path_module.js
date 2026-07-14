const path=require('path')
console.log(path.sep)
const filepath=path.join('/content','subfolder','/tst.txt')
console.log(filepath)
const base=path.basename(filepath)
console.log(base)

const abs=path.resolve(__dirname,'content','subfolder','tst.tst')
console.log(abs)