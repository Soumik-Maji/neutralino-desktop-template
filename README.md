# neutralino-desktop-template

This is a custom template for desktop specific applications only

## Use below command to use this template for creating neutralino app

```
neu create <YourAppName> --template Soumik-Maji/neutralino-desktop-template
```

```cd``` into your created project directory

Use ```neu run``` to execute code in dev mode

Use ```neu build``` to build application

## Change below things after downloading template

### mandatory changes
- applicationId
- applicationName
- description
- cli.binaryName - as per applicationName
- mode.window.title - as per applicationName

### change as per requirement
- nativeAllowList - add only those which are used in project
- mode.window.enableInspector - during production ONLY

## Node modules
If required then simply install node modules using ```npm install <location>```

They are ignored in .gitignore file

## Final Advice
Try to keep your code inside [scripts](/resources/scripts/) directory, not mandatory though

A lot of other things can be changed as per requirement

Read [docs](https://neutralino.js.org/docs/) for it

## License
[MIT](LICENSE)
