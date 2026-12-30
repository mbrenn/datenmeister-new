// Jenkins declarative pipeline for building, testing, publishing, and deploying DatenMeister.
pipeline {
    agent any

    environment {
        // Add globally installed .NET tools to PATH so they can be invoked directly.
        PATH = "${env.PATH}:${env.HOME}/.dotnet/tools"
    }

    stages {
        
        // Installs or updates the global .NET tool BurnSystems.Make.Exe.
        stage('Install Global .NET Tools')
        {
            steps
            {
                sh """
                    set -eu
                    dotnet tool install --global BurnSystems.Make.Exe
                """
            }
        }


        // Initializes local .NET tool manifests and installs BS_Remove_File_Attribute_From_JUnit
        // in each JS test project so JUnit reports can be post-processed for Jenkins.
        stage('.Net Tools Install')
        {
            steps
            {
                sh """
                    set -eu
                    (
                        cd src/DatenMeister.Reports.Swimlane
                        dotnet new tool-manifest --force
                        dotnet tool install BS_Remove_File_Attribute_From_JUnit
                    )

                    (
                        cd src/Web/DatenMeister.Web.Assets
                        dotnet new tool-manifest --force
                        dotnet tool install BS_Remove_File_Attribute_From_JUnit
                    )
                """
            }
        }

        // Compiles the full solution in Debug configuration (default).
        stage ('Build Debug') 
        {
            steps 
            {
                // Shell build step
                dotnetBuild project: 'datenmeister-new.slnx', workDirectory: '.'
            }
        }

        // Compiles the full solution in Release configuration.
        stage ('Build Release')
        {
            steps
            {

                dotnetBuild configuration: 'Release', project: 'datenmeister-new.slnx', workDirectory: '.'
            }
        }

        // Runs the examples against the Release executor on every branch.
        stage('Run Examples') {
            steps {
                sh '''
                    set -eu
                    mkdir -p example/actions/Executable
                    cp -r src/DatenMeister.Action.Executor/bin/Release/net10.0/. example/actions/Executable/
                    bash example/run_all_examples.sh
                '''
            }
        }

        // Runs the independent test suites concurrently after both configurations are built.
        stage('Tests') {
            parallel {
                // Runs all .NET unit test projects against the Debug build without rebuilding.
                // Each project writes a distinct TRX report and continues on error.
                stage('Test Debug') {
                    steps {
                        dotnetTest logger: 'trx;LogFileName=test.debug.trx', project: 'src/Tests/DatenMeister.Tests/DatenMeister.Tests.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.actions.debug.trx', project: 'src/Tests/DatenMeister.Actions.Tests/DatenMeister.Actions.Tests.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.core.typeindexstorage.debug.trx', project: 'src/Tests/DatenMeister.Core.TypeIndexStorage.Tests/DatenMeister.Core.TypeIndexStorage.Tests.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.web.debug.trx', project: 'src/Tests/DatenMeister.Tests.Web/DatenMeister.Tests.Web.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.provider.json.debug.trx', project: 'src/Tests/DatenMeister.Provider.Json.Test/DatenMeister.Provider.Json.Test.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.domains.debug.trx', project: 'src/Tests/DatenMeister.Domains.Tests/DatenMeister.Domains.Tests.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.issuemeister.debug.trx', project: 'src/Tests/IssueMeisterLib.Tests/IssueMeisterLib.Tests.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.timecacheddictionary.debug.trx', project: 'src/BurnSystems.TimeCachedDictionary.Tests/BurnSystems.TimeCachedDictionary.Tests.csproj', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.dataview.actions.debug.trx', project: 'src/DatenMeister.DataView.Actions.Tests/DatenMeister.DataView.Actions.Tests.csproj', continueOnError: true, noBuild: true
                        mstest(testResultsFile: '**/*.debug.trx')
                    }
                }

                // Runs all .NET unit test projects against the Release build without rebuilding.
                // Each project writes a distinct TRX report and continues on error.
                stage('Test Release') {
                    steps {
                        dotnetTest logger: 'trx;LogFileName=test.release.trx', project: 'src/Tests/DatenMeister.Tests/DatenMeister.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.actions.release.trx', project: 'src/Tests/DatenMeister.Actions.Tests/DatenMeister.Actions.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.core.typeindexstorage.release.trx', project: 'src/Tests/DatenMeister.Core.TypeIndexStorage.Tests/DatenMeister.Core.TypeIndexStorage.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.web.release.trx', project: 'src/Tests/DatenMeister.Tests.Web/DatenMeister.Tests.Web.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.provider.json.release.trx', project: 'src/Tests/DatenMeister.Provider.Json.Test/DatenMeister.Provider.Json.Test.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.domains.release.trx', project: 'src/Tests/DatenMeister.Domains.Tests/DatenMeister.Domains.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.issuemeister.release.trx', project: 'src/Tests/IssueMeisterLib.Tests/IssueMeisterLib.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.timecacheddictionary.release.trx', project: 'src/BurnSystems.TimeCachedDictionary.Tests/BurnSystems.TimeCachedDictionary.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        dotnetTest logger: 'trx;LogFileName=test.dataview.actions.release.trx', project: 'src/DatenMeister.DataView.Actions.Tests/DatenMeister.DataView.Actions.Tests.csproj', configuration: 'Release', continueOnError: true, noBuild: true
                        mstest(testResultsFile: '**/*.release.trx')
                    }
                }

                // Runs npm tests in both projects and publishes their JUnit reports.
                stage('JS Tests') {
                    steps {
                        sh """
                            set -eu
                            (
                                cd src/DatenMeister.Reports.Swimlane
                                npm test
                                dotnet tool run bs-remove-file-attribute-from-junit ./jstests.xml
                            )

                            (
                                cd src/Web/DatenMeister.Web.Assets
                                npm test
                                dotnet tool run bs-remove-file-attribute-from-junit ./jstests.xml
                            )
                        """

                        xunit(
                            tools: [
                                JUnit(pattern: 'src/Web/DatenMeister.Web.Assets/jstests.xml'),
                                JUnit(pattern: 'src/DatenMeister.Reports.Swimlane/jstests.xml')
                            ]
                        )
                    }
                }
            }
        }
        
        // On develop/master/main branches, clears previous publish output and publishes
        // framework-dependent Release builds of WebServer and Action.Executor.
        stage ('Publish dotnet')
        {
            when {
                expression { ['develop', 'master', 'main'].contains(env.BRANCH_NAME) }
            }
            steps {
                sh """
                rm -rf publish
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release --no-self-contained -o publish/dotnet/WebServer
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release --no-self-contained -o publish/dotnet/Action.Executor
                """
            }
        }
        
        // On develop/master/main branches, publishes self-contained Release builds
        // of WebServer and Action.Executor targeting win-x64.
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
        
        // On develop/master/main branches, publishes self-contained Release builds
        // of WebServer and Action.Executor targeting linux-x64.
        stage ('Publish linux-x64')
        {
            when {
                expression { ['develop', 'master', 'main'].contains(env.BRANCH_NAME) }
            }
            steps {
                sh """
                dotnet publish src/Web/DatenMeister.WebServer/DatenMeister.WebServer.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/WebServer                
                dotnet publish src/DatenMeister.Action.Executor/DatenMeister.Action.Executor.csproj -c Release -r linux-x64 --self-contained true -o publish/linux-x64/Action.Executor                
                """
            }
        }

        // On develop/master/main branches, packages the entire publish directory into datenmeister.zip.
        stage ('Zip publish')
        {
            when {
                expression { ['develop', 'master', 'main'].contains(env.BRANCH_NAME) }
            }
            steps {
                sh '''
                rm -f datenmeister.zip
                zip -r datenmeister.zip publish
                '''
            }
        }
        
        // On main/master branches, uploads datenmeister.zip to depon.net via SSH/SCP
        // using a temporary filename and atomically moves it into place.
        stage('Upload ZIP') {        
            when {
                 expression { ['main', 'master'].contains(env.BRANCH_NAME) }
             }
             steps {
                 sshagent(credentials: ['depon.net']) {
                     sh '''
                         set -eu
                         remote="/var/www/html/downloads"
                         scp datenmeister.zip \
                             "mbrenn@depon.net:$remote/datenmeister-${BUILD_NUMBER}.zip.tmp"
                         ssh mbrenn@depon.net \
                             "mv '$remote/datenmeister-${BUILD_NUMBER}.zip.tmp' '$remote/datenmeister.zip'"
                     '''
                 }
             }
         }         
    }
}