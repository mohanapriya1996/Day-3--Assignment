function  launchBrowser(browserName) {
    
   if (browserName=="Chrome" ) {
    console.log("The browser is a Chrome Browser")
 }
 else{
        console.log("Firefox")

 }
}
function runTests(Testtype) {
   switch (Testtype) {

    case 1:
        console.log("sanity")
        break;
      case 2:
        console.log("Regression")
        break;  
    default:
        
        console.log("smoke")
        break;
        
   } 
    
}
launchBrowser("Chrome");
 runTests(1);

