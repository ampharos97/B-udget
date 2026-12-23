function budgetcalc(all_transactions) {

    let budget = 0
    
    for (const transaction of all_transactions) {
        budget += transaction.amount
    }

    return budget
}

function printbudget() {
    budgetDisplay.textContent = 'Your budget is: ' + budgetcalc(all_transactions)
}

function refreshAndSave(){
    printbudget()

    all_transactions.sort((a,b) => {
    let marker = 0
    if (a.date < b.date) {
        marker = 1
    }
    if (a.date > b.date) {
        marker = -1
    }
    if (a.date == b.date) {
        marker = 0
    }
    return marker
    })

    transactionlistdisplay(transactionlist,all_transactions)

    localStorage.setItem('all_transaction', JSON.stringify(all_transactions))
}

function transactionlistdisplay(parentlist,all_transactions) {

    parentlist.textContent = ''

    for (const transaction of all_transactions) {
        const transactionlistitem = document.createElement('li')
        transactionlistitem.textContent = transaction.label + ' | ' + transaction.amount + ' | ' + transaction.date
        parentlist.appendChild(transactionlistitem)
        const buttonX = document.createElement('button')
        buttonX.textContent = 'X'
        transactionlistitem.appendChild(buttonX)
        buttonX.addEventListener('click',() => removetransaction(transaction))
    } 
}

function removetransaction(transaction){

    const indextormove = all_transactions.indexOf(transaction)

    all_transactions.splice(indextormove,1)

    refreshAndSave()

}

function exporttransaction(){
    const transactionstring = JSON.stringify(all_transactions, null, 2)
    const blob = new Blob([transactionstring], {type: "application/json"})
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = "export.json"
    link.click()
}

function importtransaction(){
    const filereader = new FileReader()
    filereader.addEventListener('load', () => {
        let tmp_trans = []
        try {
            tmp_trans = JSON.parse(filereader.result)
            if (Array.isArray(tmp_trans)){
            let allvalid = true
            for (const tmp_tran of tmp_trans){
                if (isNaN(parseFloat(tmp_tran.amount))) {
                allvalid = false
                }}
            if (allvalid) {
                all_transactions = tmp_trans
                refreshAndSave()
                ErrorDisplay.textContent = ''
                } else {
                ErrorDisplay.textContent = 'JSON file is an array but not correct' 
            }} else {
            ErrorDisplay.textContent = 'JSON file does not contain an array'
            }
        } catch (error) {
            ErrorDisplay.textContent = 'Please enter a valid JSON array file.'
        }
    })
    if (!inputButton.files[0]) {
        ErrorDisplay.textContent = 'No file was selected'
    } else {
        filereader.readAsText(inputButton.files[0])
    }
}

function addtransaction(){

    if (isNaN(parseFloat(Amountinput.value))) {
        ErrorDisplay.textContent = 'Please enter a valid number for the amount.'
    return 
    }

    ErrorDisplay.textContent = ''

    const temptransaction = {
        label : Labelinput.value,
        amount : parseFloat(Amountinput.value),
        date : Dateinput.value
    }

    all_transactions.push(temptransaction)
    Labelinput.value=''
    Amountinput.value=''
    Dateinput.value=''
    refreshAndSave()
}

const parser = localStorage.getItem('all_transaction')

let all_transactions = []

if (parser !== null) {
    all_transactions = JSON.parse(parser)
}

const budgetDisplay = document.getElementById('budget_display')
const Labelinput = document.getElementById('label_input')
const Amountinput = document.getElementById('amount_input')
const Dateinput = document.getElementById('date_input')
const ErrorDisplay = document.getElementById('error_display')
const addTransactionButton = document.getElementById('add_transaction')
addTransactionButton.addEventListener('click', addtransaction)
const transactionlist = document.getElementById('transaction_list')
const exportButton = document.getElementById('exporttransaction')
exportButton.addEventListener('click', exporttransaction)
const inputButton = document.getElementById('inputtransaction')
inputButton.addEventListener('change', importtransaction)
refreshAndSave()

