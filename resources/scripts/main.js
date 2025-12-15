/// <reference path="../neutralino.d.ts" />
// above line is for getting IntelliSense of the native functions. (Doubt on how well this works)

/**
 * Handle ready event - called when app is initialized
 */
function onReady() {
    // Any initialization code if required goes here
    // Required specially if script is not type="module" in html
    // console.log('App is ready!');
}
/**
 * Function to handle the window close event by gracefully exiting the Neutralino application.
 */
function onWindowClose() {
    // put any clean up or warn before close code here
    Neutralino.app.exit();
}
Neutralino.init();  // Initialize Neutralino
Neutralino.events.on("windowClose", onWindowClose); // Register app close event listener
Neutralino.events.on("ready", onReady); // Register app initialized event listener

// +-----------------------------------------------------------------------------------------+
// | YOUR CODE GOES BELOW THIS LINE. ABOVE STUFF ARE REQUIRED THINGS. DON'T DELETE ANYTHING. |
// +-----------------------------------------------------------------------------------------+
