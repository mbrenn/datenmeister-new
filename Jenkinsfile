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

        stage ('Build Debug') 
        {
            steps 
            {
                // Shell build step
                dotnetBuild project: 'datenmeister-new.slnx', workDirectory: '.'
            }
        }

/*
        stage ('Build Release')
        {
            steps
            {

                dotnetBuild configuration: 'Release', project: 'datenmeister-new.slnx', workDirectory: '.'
            }
        }

        stage ('Test Debug')
        {
            steps
            {
                dotnetTest logger: 'trx;LogFileName=test.trx', project: 'src/Tests/DatenMeister.Tests/DatenMeister.Tests.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.actions.trx', project: 'src/Tests/DatenMeister.Actions.Tests/DatenMeister.Actions.Tests.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.core.typeindexstorage.trx', project: 'src/Tests/DatenMeister.Core.TypeIndexStorage.Tests/DatenMeister.Core.TypeIndexStorage.Tests.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.web.trx', project: 'src/Tests/DatenMeister.Tests.Web/DatenMeister.Tests.Web.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.provider.json.trx', project: 'src/Tests/DatenMeister.Provider.Json.Test/DatenMeister.Provider.Json.Test.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.domains.trx', project: 'src/Tests/DatenMeister.Domains.Tests/DatenMeister.Domains.Tests.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.issuemeister.trx', project: 'src/Tests/IssueMeisterLib.Tests/IssueMeisterLib.Tests.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.timecacheddictionary.trx', project: 'src/BurnSystems.TimeCachedDictionary.Tests/BurnSystems.TimeCachedDictionary.Tests.csproj', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.dataview.actions.trx', project: 'src/DatenMeister.DataView.Actions.Tests/DatenMeister.DataView.Actions.Tests.csproj', continueOnError: true, noBuild: true

                mstest()
            }
        }

        stage ('Test Release')
        {
            steps
            {
                dotnetTest logger: 'trx;LogFileName=test.trx', project: 'src/Tests/DatenMeister.Tests/DatenMeister.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.actions.trx', project: 'src/Tests/DatenMeister.Actions.Tests/DatenMeister.Actions.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.core.typeindexstorage.trx', project: 'src/Tests/DatenMeister.Core.TypeIndexStorage.Tests/DatenMeister.Core.TypeIndexStorage.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.web.trx', project: 'src/Tests/DatenMeister.Tests.Web/DatenMeister.Tests.Web.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.provider.json.trx', project: 'src/Tests/DatenMeister.Provider.Json.Test/DatenMeister.Provider.Json.Test.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.domains.trx', project: 'src/Tests/DatenMeister.Domains.Tests/DatenMeister.Domains.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.issuemeister.trx', project: 'src/Tests/IssueMeisterLib.Tests/IssueMeisterLib.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.timecacheddictionary.trx', project: 'src/BurnSystems.TimeCachedDictionary.Tests/BurnSystems.TimeCachedDictionary.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                dotnetTest logger: 'trx;LogFileName=test.dataview.actions.trx', project: 'src/DatenMeister.DataView.Actions.Tests/DatenMeister.DataView.Actions.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true

                mstest()
            }            
        }

        stage ('JS Tests')
        {
            steps
            {
                sh """
                    cd src/DatenMeister.Reports.Swimlane
                    npm test
                    dotnet tool run bs-remove-file-attribute-from-junit ./jstests.xml
                    cd ../..

                    cd src/Web/DatenMeister.Web.Assets
                    npm test
                    dotnet tool run bs-remove-file-attribute-from-junit ./jstests.xml
                    cd ../../..
                """

                xunit(
                    tools: [
                        JUnit(pattern: 'src/Web/DatenMeister.Web.Assets/jstests.xml'),
                        JUnit(pattern: 'src/DatenMeister.Reports.Swimlane/jstests.xml')
                    ]
                )
            }
        }
        */
        
        stage ('Publish dotnet')
        {
            when {
                expression { ['develop', 'master', 'main'].contains(env.BRANCH_NAME) }
            }
            steps {
                sh """
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release --no-self-contained -o publish/dotnet/WebServer
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release --no-self-contained -o publish/dotnet/Action.Executor
                """
            }
        }
        
        stage ('Publish win-x64')
        {
            when {
                expression { ['develop', 'master', 'main'].contains(env.BRANCH_NAME) }
            }
            steps {
                sh """                
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release -r win-x64 --self-contained true -o publish/win-x64/WebServer
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release -r win-x64 --self-contained true -o publish/win-x64/Action.Executor                
                """
            }
        }
        
        stage ('Publish linux-x64')
        {
            when {
                expression { ['feature/improve_usability'].contains(env.BRANCH_NAME) }
            }
            steps {
                sh """
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/WebServer                
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/Action.Executor                
                """
            }
        }

        stage ('Zip publish')
        {
            when {
                expression { ['feature/improve_usability'].contains(env.BRANCH_NAME) }
            }
            steps {
                sh '''
                rm -f datenmeister.zip
                zip -r datenmeister.zip publish
                '''
            }
        }
        
        stage('Upload ZIP') {        
            when {
                 expression { ['feature/improve_usability'].contains(env.BRANCH_NAME) }
             }
             steps {
                 sshagent(credentials: ['download-server-ssh']) {
                     sh '''
                         set -eu
                         remote="/srv/downloads/datenmeister/$BRANCH_NAME"
                         scp -o StrictHostKeyChecking=yes datenmeister.zip \
                             "mbrenn@depon.net:$remote/datenmeister-${BUILD_NUMBER}.zip.tmp"
                         ssh -o StrictHostKeyChecking=yes mbrenn@depon.net \
                             "mv '$remote/datenmeister-${BUILD_NUMBER}.zip.tmp' '$remote/datenmeister.zip'"
                     '''
                 }
             }
         }         
    }
}