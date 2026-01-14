function fakeBin(x){
    return x
.split("")
.map (digit => digit <5 ?0: 1)
.join("")
}
console.log(fakeBin("57623456790"))