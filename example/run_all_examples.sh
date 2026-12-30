#!/usr/bin/env bash
set -eu

example_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

for example in \
    'actions/100 Reports/Load_and_report_of_Excel' \
    'actions/100 Reports/Static_Page_ZipCode_Table' \
    'actions/200 Checker/Compare_Excels'
do
    echo "Running $example"
    (
        cd "$example_dir/$example"
        bash -e run.sh
    )
done