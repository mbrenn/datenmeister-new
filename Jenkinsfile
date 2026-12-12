pipeline {
    agent any

    environment {
        PATH = "${env.PATH}:${env.HOME}/.dotnet/tools"
    }

    stages {
        
        stage('NPM install')
        {
            steps
            {                    
                sh """     
                    dotnet tool install --global BurnSystems.Make.Exe                           
                """
            }
        }


        stage('Cake Install')
        {
            steps
            {                    
                sh """      
                    cd src/DatenMeister.Reports.Swimlane
                    dotnet new tool-manifest --force
                    dotnet tool install BS_Remove_File_Attribute_From_JUnit
                    cd ../..

                    cd src/Web/DatenMeister.Web.Assets
                    dotnet new tool-manifest --force
                    dotnet tool install BS_Remove_File_Attribute_From_JUnit
                    cd ../../..
                """
            }
        }
        
        stage ('Publish dotnet')
        {
            steps {
                sh """
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release --no-self-contained -o publish/dotnet/WebServer
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release --no-self-contained -o publish/dotnet/Action.Executor
                """
            }
        }
        
        stage ('Publish win-x64')
        {
            steps {
                sh """                
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release -r win-x64 --self-contained true -o publish/win-x64/WebServer
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release -r win-x64 --self-contained true -o publish/win-x64/Action.Executor                
                """
            }
        }
        
        stage ('Publish linux-x64')
        {
            steps {
                sh """
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/WebServer                
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/Action.Executor                
                """
            }
        }
    }
}