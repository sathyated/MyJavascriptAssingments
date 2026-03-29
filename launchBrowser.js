console.log("Usage of if and switch condition");
function launchBrowser()
{
    let browserName = "Chrome"

    if(browserName == "Chrome"){
        console.log("Opening chrome browser")
    } else if (browserName == "firefox"){
        console.log("Opening firefox browser")
    }
    runTests();
}
function runTests(){
    let testType = "smoke"
    switch(testType){
        case "smoke":
            console.log("smoke test performed")
            break;

        case "sanity":
            console.log("sanity test performed")
            break;
        default:
            console.log("Regression test perfomed")
            break;
    }
}
launchBrowser();