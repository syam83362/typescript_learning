what is typescript

typescript is programming language built on top of javascript
type script features: 
    static typing
    code completion
    refactoring
    shorthand notations


typescript is just like javascript but with the type checking

ts config file
to configure the latest es6 features


there are two different modules one is old one commmonjs and another is ESNext

the commonjs usess the old way of module.exports and require
and remove the line verbatimModuleSyntax

 "sourceMap": true,

 this configuration tells how a javascript code generated for the typescript code


Debugging using typescript

here in the launch.json there is some configuration, here is we need to add a configuration that node builds the typescript files

in debug console of vscode there is option to create a launch.json file there we need to customize the configuration

{
    // Use IntelliSense to learn about possible attributes.
    // Hover to view descriptions of existing attributes.
    // For more information, visit: https://go.microsoft.com/fwlink/?linkid=830387
    "version": "0.2.0",
    "configurations": [


        {
            "type": "node",
            "request": "launch",
            "name": "Launch Program",
            "skipFiles": [
                "<node_internals>/**"
            ],
            "program": "${workplaceFolder}/dist/index.js",
            "preLaunchTask": "tsc: build - tsconfig.json",
            "outFiles": [
                "${workspaceFolder}/**/*.js"
            ]
        }
    ]
}

this was the configuration and the line we need to configure is preLaunchTask