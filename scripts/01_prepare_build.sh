# Install .Net Pre-Requisites
apt-get update && apt-get install -y python3 git dotnet-sdk-10.0 npm python-is-python3
dotnet tool install --global BurnSystems.Make.Exe --version 1.0.5
npm install -g typescript@7.0.2

