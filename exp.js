console.log('miko ewas here')
function change_algorithm(watch){
    let search = document.getElementsByClassName('ytSearchboxComponentInput yt-searchbox-input title');
    let searching = document.getElementsByClassName('ytSearchboxComponentSearchButton ytSearchboxComponentSearchButtonDark')
    search[0].value = watch;
    searching[0].click()
    
}

function findword(sentence, word){
    // Add a check to ensure sentence is a string before calling .split()
    if (!sentence || typeof sentence !== 'string') return false;
    
    let organized = sentence.split(' ');
    for (let i in organized){
        let lowerd = (organized[i]).toLowerCase()
        if (word === lowerd){
            return true
        }
    }
    return false;
}

function findw(sentence, ...words){
    for (let w in words){
        let f = findword(sentence, words[w]);
        if (f === true){
            return true
        }
    }
    return false;
}


const delay = ms => new Promise(resolve => setTimeout(resolve, ms));

// function watchtime(dd) {
//     // intervalId allows you to stop the loop later if needed using clearInterval(intervalId)
//     const intervalId = setInterval(() => {
//         const timeElement = document.getElementsByClassName('ytp-time-contents')[0];
        
//         // Safety check: ensure the element exists before reading attributes
//         if (!timeElement) {
//             console.log("Waiting for video player to load...");
//             return;
//         }

//         const ariaLabel = timeElement.getAttribute('aria-label');
        
//         // Safety check: ensure the attribute exists
//         if (ariaLabel) {
           

//             let org = ariaLabel.split(' ');
//             console.log(org[0],org[2])
//             let second = Number(org[2])
//             let minute = Number(org[0])
            
//             console.log(dd,'dd')
//             if (minute === 0 && second >= dd) {
//                 console.log("Matches '0':", ariaLabel);
//                 clearInterval(intervalId);
//                 return;
//             }
//             console.log("Current time:", ariaLabel,'sep',minute,second);
//         }
//     }, 5000); // 5000 milliseconds = 5 seconds
// }






async function watchtime(dd) {
    // intervalId allows you to stop the loop later if needed using clearInterval(intervalId)
    function excutewatch(dd){
        const timeElement = document.getElementsByClassName('ytp-time-contents')[0];
        // Safety check: ensure the element exists before reading attributes
        if (!timeElement) {
            console.log("Waiting for video player to load...");
        }

        const ariaLabel = timeElement.getAttribute('aria-label');
        
        // Safety check: ensure the attribute exists
        if (ariaLabel) {
            let org = ariaLabel.split(' ');
            
            let second = Number(org[2])
            let minute = Number(org[0])
            
            console.log(minute,second);
            console.log(dd,'dd')
            if (minute >= 0 && second >= dd) {
                console.log("Matches '0':", ariaLabel);
                return true;
            }

            console.log("Current time:", ariaLabel,'sep',minute,second);
            return false
        }
    }; // 5000 milliseconds = 5 seconds

    let state =false;
    while (state == false){

        await delay(5000);
        state = excutewatch(dd)
    }
    return state
}




async function main(){

    change_algorithm('basketball');

    await delay(5000);

    let li = document.getElementsByClassName('yt-simple-endpoint style-scope ytd-video-renderer');
    let towatch = [];
    for (let i in li){
        if (findw(li[i].title,'nba','player')){
            if (towatch.indexOf(li[i])===-1){
                towatch.push(li[i])
            }
        }
    }

    for (let vedios=0;vedios<=towatch.length;vedios++){

        console.log(towatch)
        towatch[vedios].click();

        delay(4000);
        let c = document.getElementsByClassName('ytLockupMetadataViewModelTitle');
        for (let i in c){
            console.log(c[i],'ccccc')
            if (findw(c[i].ariaLabel,'nba','player') === true){
                if (towatch.indexOf(c[i])===-1){
                    towatch.push(c[i])
                }
            }
        }
        await watchtime(20)

    }

    return towatch;

}


let m = main()
console.log(m, 'finished')
