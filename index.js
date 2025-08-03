import { GoogleGenAI } from "@google/genai";
import readlineSync from 'readline-sync';
import { exec } from "child_process";
import { promisify } from "util";
import os from 'os';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const platform = os.platform();

const asyncExecute = promisify(exec);

const History = [];
const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_GENAI_API_KEY });


//  Tool create karte hai, jo kisi bhi terminal/ shell command ko execute kar sakta hai

async function executeCommand({command}) {
     
    try{
        const {stdout, stderr} = await asyncExecute(command);

        if(stderr && stderr.trim() !== ''){
            console.log(`Warning: ${stderr}`);
        }

        return `Success: Command executed successfully`

    }
    catch(error){
        console.log(`Error: ${error.message}`);
        return `Error: ${error.message}`
    }
    
}

// Helper function for Windows file operations
async function createFileWithContent({filePath, content}) {
    try {
        // Ensure the directory exists
        const dir = path.dirname(filePath);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        
        // Write the file using Node.js fs
        fs.writeFileSync(filePath, content, 'utf8');
        
        return `Success: File ${filePath} created with content`
    }
    catch(error){
        console.log(`Error creating file: ${error.message}`);
        return `Error: ${error.message}`
    }
}


const executeCommandDeclaration = {
    name: "executeCommand",
    description:"Execute a single terminal/shell command. A command can be to create a folder, file, write on a file, edit the file or delete the file",
    parameters:{
        type:'OBJECT',
        properties:{
            command:{
                type:'STRING',
                description: 'It will be a single terminal command. Ex: "mkdir calculator"'
            },
        },
        required: ['command']   
    }

}

const createFileWithContentDeclaration = {
    name: "createFileWithContent",
    description: "Create a file with specific content using Windows PowerShell",
    parameters: {
        type: 'OBJECT',
        properties: {
            filePath: {
                type: 'STRING',
                description: 'Path to the file to create (use Windows path separators)'
            },
            content: {
                type: 'STRING',
                description: 'Content to write to the file'
            }
        },
        required: ['filePath', 'content']
    }
}

const availableTools = {
   executeCommand,
   createFileWithContent
}


async function runAgent(userProblem) {

    History.push({
        role:'user',
        parts:[{text:userProblem}]
    });

   
    while(true){
    
   const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: History,
    config: {
        systemInstruction: `You are an Website builder expert. You have to create the frontend of the website by analysing the user Input.
        You have access of tool, which can run or execute any shell or terminal command.
        
        Current user operation system is: ${platform} (Windows Command Prompt)
        IMPORTANT: Use Windows Command Prompt (cmd) commands since the user is on Windows CMD.

        <-- What is your job -->
        1: Analyse the user query to see what type of website the want to build
        2: Give them command one by one , step by step
        3: Use available tool executeCommand or createFileWithContent

        // Windows Command Prompt (CMD) Commands to use:
        1: Create folder: mkdir foldername
        2: Create empty file: type nul > filename.html
        3: Write content to file: Use createFileWithContent tool (preferred) OR echo content > filename.html
        4: Navigate to folder: cd foldername
        5: List files: dir

        // IMPORTANT RULES:
        - Create folder FIRST, then create files inside that folder
        - ALWAYS use the full path including the folder name: "foldername\\index.html"
        - Use createFileWithContent tool for writing HTML/CSS/JS content (more reliable)
        - Use executeCommand only for folder creation and navigation
        - Don't create duplicate commands for the same task
        - Complete ALL files (index.html, style.css, script.js) before finishing
        - Use Windows path separators (\\) in file paths
        - Use CMD commands, NOT PowerShell commands
        - NEVER create files in root directory, always inside the project folder

        // CORRECT EXAMPLE:
        - Create folder: mkdir my_website
        - Create files: createFileWithContent with filePath: "my_website\\index.html"
        - WRONG: filePath: "index.html" (creates in root)
        - RIGHT: filePath: "my_website\\index.html" (creates in folder)

        You have to provide the Windows Command Prompt command to user, they will directly execute it

        Remember: Use Windows path separators (\\) and CMD syntax, not PowerShell.
        `,
    tools: [{
      functionDeclarations: [executeCommandDeclaration, createFileWithContentDeclaration]
    }],
    },
   });


   if(response.functionCalls&&response.functionCalls.length>0){
    
    const {name,args} = response.functionCalls[0];

    const funCall =  availableTools[name];
    const result = await funCall(args);

    const functionResponsePart = {
      name: name,
      response: {
        result: result,
      },
    };
   
    // model 
    History.push({
      role: "model",
      parts: [
        {
          functionCall: response.functionCalls[0],
        },
      ],
    });

    // result Ko history daalna

    History.push({
      role: "user",
      parts: [
        {
          functionResponse: functionResponsePart,
        },
      ],
    });
   }
   else{

    History.push({
        role:'model',
        parts:[{text:response.text}]
    })
    console.log(response.text);
    
    // Add completion message
    console.log("\nWebsite creation completed!");
    console.log("=".repeat(30) + "\n");
    
    break;
   }


  }




}


async function main() {

    console.log("Website Builder for Windows");
    console.log("=".repeat(30));
    
    const userProblem = readlineSync.question("What website would you like to build? --> ");
    await runAgent(userProblem);
    main();
}


main();





