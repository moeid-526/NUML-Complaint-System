// Initialize Web3 and contract instance
let web3;
let contract;
let account;

// Replace with your contract ABI and deployed address
const contractAbi = [
	{
		"inputs": [
			{
				"internalType": "string",
				"name": "eventType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "description",
				"type": "string"
			}
		],
		"name": "addLog",
		"outputs": [],
		"stateMutability": "nonpayable",
		"type": "function"
	},
	{
		"anonymous": false,
		"inputs": [
			{
				"indexed": false,
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "eventType",
				"type": "string"
			},
			{
				"indexed": false,
				"internalType": "string",
				"name": "description",
				"type": "string"
			},
			{
				"indexed": true,
				"internalType": "address",
				"name": "userAddress",
				"type": "address"
			}
		],
		"name": "LogCreated",
		"type": "event"
	},
	{
		"inputs": [],
		"name": "getLogs",
		"outputs": [
			{
				"components": [
					{
						"internalType": "uint256",
						"name": "timestamp",
						"type": "uint256"
					},
					{
						"internalType": "string",
						"name": "eventType",
						"type": "string"
					},
					{
						"internalType": "string",
						"name": "description",
						"type": "string"
					},
					{
						"internalType": "address",
						"name": "userAddress",
						"type": "address"
					}
				],
				"internalType": "struct SystemLogs.Log[]",
				"name": "",
				"type": "tuple[]"
			}
		],
		"stateMutability": "view",
		"type": "function"
	},
	{
		"inputs": [
			{
				"internalType": "uint256",
				"name": "",
				"type": "uint256"
			}
		],
		"name": "logs",
		"outputs": [
			{
				"internalType": "uint256",
				"name": "timestamp",
				"type": "uint256"
			},
			{
				"internalType": "string",
				"name": "eventType",
				"type": "string"
			},
			{
				"internalType": "string",
				"name": "description",
				"type": "string"
			},
			{
				"internalType": "address",
				"name": "userAddress",
				"type": "address"
			}
		],
		"stateMutability": "view",
		"type": "function"
	}
];

// Replace with your contract's deployed address
const contractAddress = '0x606c2837690fd5F296030C9cE0Ea47A1Aa1eD3f3';

// Initialize Web3 and set up contract
if (window.ethereum) {
  web3 = new Web3(window.ethereum);
  try {
    // Request user accounts using the new method
    const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
    account = accounts[0]; // Get the first account
    contract = new web3.eth.Contract(contractAbi, contractAddress);
  } catch (error) {
    console.error('User denied account access or an error occurred:', error);
    alert('User denied account access or an error occurred.');
  }
} else {
  alert('Please install MetaMask or use a Web3-compatible browser.');
}

// Function to store logs on the blockchain (batching logs)
async function storeLogs() {
  try {
    if (contract && account) {
      const activityLogs = getActivityLogs();  // Function that gets logs from the page

      if (activityLogs.length === 0) {
        alert('No activity logs to store.');
        return;
      }

      // Collect the individual log data into arrays
      const activityTypes = activityLogs.map(log => log.activityType);
      const descriptions = activityLogs.map(log => log.description);
      const timestamps = activityLogs.map(log => log.timestamp);
      const pages = activityLogs.map(log => log.page);

      // Store logs on blockchain in a single transaction
      await contract.methods.storeLogs(activityTypes, descriptions, timestamps, pages).send({ from: account });

      alert('Logs successfully stored on the blockchain.');
    } else {
      alert('No contract or account found.');
    }
  } catch (error) {
    console.error('Error storing logs:', error);
    alert('An error occurred while storing the logs.');
  }
}


// Function to generate logs (retrieve from the blockchain)
async function generateLogs() {
  try {
    if (contract && account) {
      // Retrieve logs from the smart contract
      const logs = await contract.methods.getAllLogs().call({ from: account });
      
      // Display the logs on the webpage
      const activityList = document.getElementById('activity-list');
      activityList.innerHTML = ''; // Clear previous logs

      if (logs.length > 0) {
        logs.forEach((log, index) => {
          const listItem = document.createElement('li');
          listItem.textContent = `Log ${index + 1} - Type: ${log.activityType}, Description: ${log.description}, Time: ${log.timestamp}, Page: ${log.page}`;
          activityList.appendChild(listItem);
        });
      } else {
        activityList.innerHTML = '<li>No logs found.</li>';
      }
      
      console.log('Logs retrieved:', logs);
    } else {
      alert('Contract or account not found.');
    }
  } catch (error) {
    console.error('Error retrieving logs:', error);
    alert('An error occurred while retrieving the logs.');
  }
}

// Event listener for the "Generate Logs" button
document.getElementById('generate-logs').addEventListener('click', generateLogs);

// Event listener for the "Store Logs" button
document.getElementById('store-logs').addEventListener('click', storeLogs);

// Dummy function to simulate getting activity logs from the page
function getActivityLogs() {
  // Replace with actual logic for tracking activities on your site.
  return [
    { activityType: 'Page Load', description: 'Home page loaded', timestamp: new Date().toISOString(), page: 'Home' },
    { activityType: 'Button Click', description: 'Search button clicked', timestamp: new Date().toISOString(), page: 'Home' },
    { activityType: 'Page Load', description: 'CMS page loaded', timestamp: new Date().toISOString(), page: 'CMS' }
  ];
}
