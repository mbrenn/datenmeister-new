Set-Location ..
Set-Location src

# Builds the Release Folder
$project = "datenmeister-new.sln"
$parameter = "/p:Configuration=Release"
$switches = "-nologo"

$onlyOne = $false;
$verbosity = "-v:m"

if($args -contains '--debug')
{
    $verbosity = "-v:d"
    Write-Host "Using detailed build output (--debug)"
}

if($args -contains '--onlyone')
{
    $onlyOne = $true;
    Write-Host "We just test our automatic generation on one type  (--onlyone)"
}

if(!($args -contains '--nobuild')) {    
    Write-Output "Building DatenMeister (can be skipped with --nobuild)"
    Set-Location DatenMeister.SourceGeneration.Console
    & dotnet build DatenMeister.SourceGeneration.Console.csproj $switches $verbosity $parameter
    if($LASTEXITCODE -ne 0)
    {
        Write-Error "dotnet build failed with exit code $LASTEXITCODE. Aborting."
        Set-Location ../..
        Set-Location scripts
        exit $LASTEXITCODE
    }
    Set-Location ..
}
else
{
    Write-Host "Skipping build"
}


if(!$onlyOne)
{    
    Write-Output "-- Mof"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Core/XmiFiles/MOF.xmi" "./DatenMeister.Core.Model/EMOF" "DatenMeister.Core.Models.EMOF" "dm:///mof.types.internal.datenmeister/"

    Write-Output "-- UML"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Core/XmiFiles/UML.xmi" "./DatenMeister.Core.Model/EMOF" "DatenMeister.Core.Models.EMOF" "dm:///uml.types.internal.datenmeister/"

    Write-Output "-- PrimitiveTypes"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Core/XmiFiles/PrimitiveTypes.xmi" "./DatenMeister.Core.Model/EMOF" "DatenMeister.Core.Models.EMOF" "dm:///primitives.types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.Core"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Core/XmiFiles/Types/DatenMeister.xmi" "./DatenMeister.Core.Model" "DatenMeister.Core.Models" "dm:///types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.Reports.Forms"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Reports.Forms/Xmi/DatenMeister.Reports.Types.xmi" "./DatenMeister.Reports.Forms/Model" "DatenMeister.Reports.Forms.Model" "dm:///types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.Extent.Forms"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Extent.Forms/Xmi/DatenMeister.Extent.Forms.Types.xmi" "./DatenMeister.Extent.Forms/Model" "DatenMeister.Extent.Forms.Model" "dm:///types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.Actions"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Actions/Xmi/DatenMeister.Actions.Types.xmi" "./DatenMeister.Actions/Model" "DatenMeister.Actions.Model" "dm:///types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.Domains"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Domains/Xmi/DatenMeister.Domains.Types.xmi" "./DatenMeister.Domains/Model" "DatenMeister.Domains.Model" "dm:///types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.Reports.Swimlane"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Reports.Swimlane/Xmi/Types.xmi" "./DatenMeister.Reports.Swimlane/Model" "DatenMeister.Reports.Swimlane.Model" "dm:///types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.ViewNodes.Forms"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.DataView.Forms/Xmi/Types.xmi" "./DatenMeister.DataView.Forms/Model" "DatenMeister.DataView.Forms.Model" "dm:///types.internal.datenmeister/"

    Write-Output "-- Creating for DatenMeister.StaticWebPages"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "Web/DatenMeister.Web.StaticPages/Xmi/Types.xmi" "./Web/DatenMeister.Web.StaticPages/Model" "DatenMeister.Web.StaticPages.Model" "dm:///types.internal.datenmeister/"

    Write-Output "-- IssueMeister"
    dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "Apps/IssueMeister/IssueMeisterLib/Xmi/IssueMeister.Types.xml" "./Apps/IssueMeister/IssueMeisterLib/Models" "IssueMeisterLib.Models" "dm:///intern.types.issues.datenmeister/"

}

Write-Output "-- Creating for DatenMeister.Zip"
dotnet ./DatenMeister.SourceGeneration.Console/bin/Release/net10.0/DatenMeister.SourceGeneration.Console.dll "DatenMeister.Zip/Xmi/DatenMeister.Zip.Types.xmi" "./DatenMeister.Zip/Model" "DatenMeister.Zip.Model" "dm:///types.internal.datenmeister/"


# Create .js files
Write-Output "--- Creating Java-Script Files for Reports"

Set-Location ..
Set-Location src/DatenMeister.Reports.Forms

tsc -p .

Move-Item Model/*.js Js/ -Force
Move-Item Model/*.ts Js/ -Force
Move-Item Model/*.map Js/ -Force

Set-Location ../..

# Create .js files
Write-Output "--- Creating Java-Script Files for Extents"

Set-Location src/DatenMeister.Extent.Forms

tsc -p .

Move-Item Model/*.js Js/ -Force
Move-Item Model/*.ts Js/ -Force
Move-Item Model/*.map Js/ -Force

Set-Location ../..

Move-Item src/DatenMeister.Core.Model/DatenMeister.ts src/Web/DatenMeister.Web.Assets/Assets/js/datenmeister/models/DatenMeister.class.ts -Force
Move-Item src/DatenMeister.Core.Model/EMOF/MOF.ts src/Web/DatenMeister.Web.Assets/Assets/js/datenmeister/models/MOF.ts -Force
Move-Item src/DatenMeister.Core.Model/EMOF/UML.ts src/Web/DatenMeister.Web.Assets/Assets/js/datenmeister/models/UML.ts -Force
Move-Item src/DatenMeister.Core.Model/EMOF/PrimitiveTypes.ts src/Web/DatenMeister.Web.Assets/Assets/js/datenmeister/models/PrimitiveTypes.ts -Force

# Copy the TS file from actions to the Web
Move-Item src/DatenMeister.Actions/Model/DatenMeister.Actions.Types.ts src/Web/DatenMeister.Web.Assets/Assets/js/datenmeister/models/DatenMeister.Actions.Types.ts -Force

Set-Location scripts



