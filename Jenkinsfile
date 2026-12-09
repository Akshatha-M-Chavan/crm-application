pipeline {
    agent any

    // ADDED: stops the HTML report from trying to open a browser on the Jenkins machine
    environment {
        PLAYWRIGHT_HTML_OPEN = 'never'
    }

    parameters {
        choice(name: 'SUITE',
               choices: ['all', 'smoke', 'regression', 'specific-file', 'specific-test'],
               description: 'What do you want to run?')
        string(name: 'SPEC_FILE',
               defaultValue: 'tests/Contact/Contact.spec.js',
               description: 'Used only when SUITE = specific-file')
        string(name: 'TEST_NAME',
               defaultValue: '',
               description: 'Used only when SUITE = specific-test (part of the test title)')
    }

    stages {
        stage('Install Dependencies') {
            steps {
                bat 'npm install'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('Run Tests') {
            steps {
                script {
                    // CHANGED: list shows file and test names in the console, html creates the report, trace records traces
                    def cmd = 'npx playwright test --reporter=list,html --trace on'

                    if (params.SUITE == 'smoke') {
                        cmd += ' --grep @smoke'
                    } else if (params.SUITE == 'regression') {
                        cmd += ' --grep @regression'
                    } else if (params.SUITE == 'specific-file') {
                        cmd += ' ' + params.SPEC_FILE
                    } else if (params.SUITE == 'specific-test') {
                        cmd += ' --grep "' + params.TEST_NAME + '"'
                    }

                    echo "Running: ${cmd}"
                    bat cmd
                }
            }
        }
    }

    post {
        always {
            // CHANGED: also archive test-results, where the trace files are saved
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', allowEmptyArchive: true
        }
    }
}