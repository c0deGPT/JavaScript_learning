function showProgress(){
    for (let i = 1; i<=5; i++) {
        setTimeout(() => {
            process.stdout.write(`\rProcess: ${i}/5`)
            if(i===5){
                console.log("\nfinished");
            }
        }, i * 500)
    }
}

showProgress()
