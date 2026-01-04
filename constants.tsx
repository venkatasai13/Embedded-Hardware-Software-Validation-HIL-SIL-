
import { FileNode } from './types';

export const INITIAL_STRUCTURE: FileNode[] = [
  {
    name: 'README.md',
    type: 'file',
    path: 'README.md',
    language: 'markdown',
    content: `# Embedded Hardware–Software Validation (HIL & SIL)

## Project Overview
This project focuses on validating an embedded hardware device and its interaction with software components using manual testing, Software-in-the-Loop (SIL), and Hardware-in-the-Loop (HIL) testing techniques.

## Objectives
- Validate hardware and software integration
- Perform SIL and HIL testing
- Identify defects and perform root cause analysis
- Automate repetitive test scenarios using Python
- Ensure system reliability in Linux environments

## Testing Types Covered
- Manual Testing (Functional & Regression)
- Software-in-the-Loop (SIL)
- Hardware-in-the-Loop (HIL)
- Automation Testing (Python)
- Log & Root Cause Analysis

## Tools & Technologies
- Python
- Embedded Linux
- Git
- Manual Testing
- SIL / HIL Concepts

## Folder Structure
- **test-plan**: Overall testing strategy
- **manual-testing**: Test cases and bug reports
- **sil-testing**: Simulation-based testing
- **hil-testing**: Real hardware validation
- **automation**: Python automation scripts
- **logs**: Sample logs for debugging
- **docs**: Test summary and reports

## Outcome
Improved system reliability, reduced manual effort through automation, and early detection of hardware-software integration issues.`
  },
  {
    name: 'test-plan',
    type: 'folder',
    path: 'test-plan',
    children: [
      {
        name: 'Test_Plan.md',
        type: 'file',
        path: 'test-plan/Test_Plan.md',
        language: 'markdown',
        content: `## Test Plan - Embedded Validation

### 1. Scope
Validation of firmware v1.0.4 on Rev B hardware.

### 2. Strategy
- SIL for logic validation.
- HIL for electrical and timing constraints.

### 3. Resources
- HIL Rack (NI PXI / dSPACE)
- Python 3.9+
- UART/CAN Debuggers`
      }
    ]
  },
  {
    name: 'manual-testing',
    type: 'folder',
    path: 'manual-testing',
    children: [
      {
        name: 'Test_Cases.md',
        type: 'file',
        path: 'manual-testing/Test_Cases.md',
        language: 'markdown',
        content: `## Manual Test Cases

### Test Case ID: TC_01
**Title:** Device Power On Validation  
**Steps:**
1. Power on the device
2. Observe system boot logs  
**Expected Result:** Device boots successfully without errors  
**Status:** Pass

---

### Test Case ID: TC_02
**Title:** Sensor Data Validation  
**Steps:**
1. Read sensor output
2. Verify value range  
**Expected Result:** Sensor values within expected range  
**Status:** Pass`
      },
      {
        name: 'Bug_Report.md',
        type: 'file',
        path: 'manual-testing/Bug_Report.md',
        language: 'markdown',
        content: `## Bug Report

**Bug ID:** BUG_01  
**Title:** Incorrect sensor value after reboot  

**Steps to Reproduce:**
1. Reboot device
2. Read sensor data

**Expected Result:** Correct sensor value  
**Actual Result:** Incorrect value displayed  

**Root Cause:**
Delay in sensor initialization after reboot

**Status:** Fixed & Verified`
      }
    ]
  },
  {
    name: 'sil-testing',
    type: 'folder',
    path: 'sil-testing',
    children: [
      {
        name: 'sil_test_description.md',
        type: 'file',
        path: 'sil-testing/sil_test_description.md',
        language: 'markdown',
        content: `Software-in-the-Loop testing was performed by simulating hardware inputs and validating software behavior without real hardware. 

The environment used QEMU to emulate the ARM Cortex-M4 architecture.`
      }
    ]
  },
  {
    name: 'hil-testing',
    type: 'folder',
    path: 'hil-testing',
    children: [
      {
        name: 'hil_test_description.md',
        type: 'file',
        path: 'hil-testing/hil_test_description.md',
        language: 'markdown',
        content: `Hardware-in-the-Loop testing was performed using real hardware to validate real-world behavior and system reliability.

Signals were injected via a custom breakout board to simulate extreme sensor conditions.`
      }
    ]
  },
  {
    name: 'automation',
    type: 'folder',
    path: 'automation',
    children: [
      {
        name: 'test_device_data.py',
        type: 'file',
        path: 'automation/test_device_data.py',
        language: 'python',
        content: `def validate_sensor_data(value):
    if 10 <= value <= 100:
        return "PASS"
    else:
        return "FAIL"

sample_value = 50
result = validate_sensor_data(sample_value)
print("Test Result:", result)`
      },
      {
        name: 'requirements.txt',
        type: 'file',
        path: 'automation/requirements.txt',
        language: 'text',
        content: `pytest
pyserial
requests`
      }
    ]
  },
  {
    name: 'logs',
    type: 'folder',
    path: 'logs',
    children: [
      {
        name: 'sample_logs.txt',
        type: 'file',
        path: 'logs/sample_logs.txt',
        language: 'text',
        content: `[2023-10-01 10:00:01] INFO: System Starting...
[2023-10-01 10:00:02] DEBUG: Initializing I2C bus 0
[2023-10-01 10:00:03] INFO: Sensor BME280 detected
[2023-10-01 10:00:05] WARNING: Voltage fluctuation detected (3.2V)`
      }
    ]
  },
  {
    name: 'docs',
    type: 'folder',
    path: 'docs',
    children: [
      {
        name: 'Test_Summary_Report.md',
        type: 'file',
        path: 'docs/Test_Summary_Report.md',
        language: 'markdown',
        content: `## Test Summary Report

- **Total Test Cases:** 10
- **Passed:** 9
- **Failed:** 1
- **Automation Coverage:** Basic regression scenarios
- **Overall Status:** Stable

**Notes:** Regression suite should be expanded for next release.`
      }
    ]
  }
];
