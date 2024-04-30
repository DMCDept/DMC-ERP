jQuery(window).ready(
    function () {
        InitTransactions();
    }
);

function InitTransactions() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divPreloader");
    $.ajax(
        {
            type: "POST",
            url: url,
            //data: data,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                jQuery('#inputhiddenCredential').val(response.d);
                jQuery('#divShowProgress').remove();
                Transactions_Qry();
                filterRegisterCommands();
                filterWarehouseCommands();
                filterStoreCommands();
                filterCashierCommands();
                filterCustomerCommands();
                filterCouponCommands();
                filterVoucherCommands();
                filterReceiptCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

//Qry
function Transactions_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#TransactionLoad").removeClass(["d-none"]);

    var cred;
    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let RegisterQID = jQuery('#FilterByRegister').val();
    argument.push(RegisterQID); //RegisterQID
    argument.push(''); //TransactionQID
    let ReceiptQID = jQuery('#FilterByReceipt').val();
    argument.push(ReceiptQID); //ReceiptQID
    argument.push(''); //ReasonQID
    let StoreQID = jQuery('#FilterByStore').val();
    argument.push(StoreQID); //StoreQID
    let CashierQID = jQuery('#FilterByCashier').val();
    argument.push(CashierQID); //CashierQID
    let CustomerQID = jQuery('#FilterByCustomer').val();
    argument.push(CustomerQID); //CustomerQID
    argument.push(''); //PriceTierQID
    argument.push(''); //TaxQID
    argument.push(''); //CurrencyQID
    argument.push(''); //ManualDiscountQID
    argument.push(''); //CustomerDiscountQID
    argument.push(''); //PromotionDiscountQID
    let CouponQID = jQuery('#FilterByCoupon').val();
    argument.push(CouponQID); //CouponQID
    let VoucherQID = jQuery('#FilterByVoucher').val();
    argument.push(VoucherQID); //VoucherQID
    argument.push(''); //PointQID
    argument.push(''); //OriginalRegisterQID
    argument.push(''); //OriginalTransactionQID
    let WarehouseQID = jQuery('#FilterByWarehouse').val();
    argument.push(WarehouseQID); //WarehouseQID


    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top

    let Where = '';

    let CurrentDatefrom = $('#inputDatefromfilter').val();//Datefrom
    let CurrentDateTo = $('#inputDateTofilter').val();//DateTo
    if (CurrentDatefrom !== null && CurrentDatefrom !== 'undefined' && CurrentDatefrom !== '' && CurrentDatefrom !== "undefined--undefined") {
        if (Where !== '' && Where !== undefined && Where !== 'undefined')
            Where += ' AND CAST([DateTime] as date) >= \'' + CurrentDatefrom + '\'';
        else
            Where = 'CAST([DateTime] as date) >= \'' + CurrentDatefrom + '\'';
    }
    if (CurrentDateTo !== null && CurrentDateTo !== 'undefined' && CurrentDateTo !== '' && CurrentDateTo !== "undefined--undefined") {
        if (Where !== '' && Where !== undefined && Where !== 'undefined')
            Where += ' AND CAST([DateTime] as date) <= \'' + CurrentDateTo + '\'';
        else
            Where = 'CAST([DateTime] as date) <= \'' + CurrentDateTo + '\'';
    }

    let IsFinished = jQuery('#FilterByIsFinished').val();
    if (IsFinished !== null && IsFinished !== undefined && IsFinished !== 'undefined' && IsFinished !== '') {
        if (Where !== '' && Where !== undefined && Where !== 'undefined')
            Where += ' AND [IsFinished] = ' + IsFinished;
        else
            Where = '[IsFinished] = ' + IsFinished;
    }

    let IsParked = jQuery('#FilterByIsParked').val();
    if (IsParked !== null && IsParked !== undefined && IsParked !== 'undefined' &&  IsParked !== '') {
        if (Where !== '' && Where !== undefined && Where !== 'undefined')
            Where += ' AND [IsParked] = ' + IsParked;
        else
            Where = '[IsParked] = ' + IsParked;
    }

    let IsDeleted = jQuery('#FilterByIsDeleted').val();
    if (IsDeleted !== null && IsDeleted !== undefined && IsDeleted !== 'undefined' && IsDeleted !== '') {
        if (Where !== '' && Where !== undefined && Where !== 'undefined')
            Where += ' AND [IsDeleted] = ' + IsDeleted;
        else
            Where = '[IsDeleted] = ' + IsDeleted;
    }

    let ForTesting = jQuery('#FilterByForTesting').val();
    if (ForTesting !== null && ForTesting !== undefined && ForTesting !== 'undefined' && ForTesting !== '') {
        if (Where !== '' && Where !== undefined && Where !== 'undefined')
            Where += ' AND [ForTesting] = ' + ForTesting;
        else
            Where = '[ForTesting] = ' + ForTesting;
    }

    if (Where !== '' && Where !== undefined && Where !== 'undefined')
        argument.push(Where);
    else
        argument.push('');//Where

    let Keyword = jQuery('#inputSearch').val();
    if (Keyword !== '' && Keyword !== undefined && Keyword !== 'undefined')
    Keyword = '%' + Keyword + '%';
    else Keyword = '';
    argument.push(Keyword);//Keyword
    argument.push('ORDER BY [DateTime] DESC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions.asmx/iPOS_Transactions_Sp_Qry";


    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                ShowTransactionsResults(response.d);
                ShowTransactions(response.d);
                $("#TransactionLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });


}

function ShowTransactionsResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#btnTotalRecordsNo').html();
    jQuery('#btnTotalRecordsNo').html('');
    var Records = jQuery('#btnRecordsNo').html();
    jQuery('#btnRecordsNo').html('');
    var Result = jQuery('#btnResultOfRecords').html();
    jQuery('#btnResultOfRecords').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowTransactions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransactions').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }
    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        let RegisterQID = row["RegisterQID"];
        let RegisterQID_Name = row["RegisterQID_Name"];
        let TransactionQID = row["TransactionQID"];
        let iSID = row["iSID"];
        let DateTime = row["DateTime"];
        let CashierQID = row["CashierQID"];
        let CashierQID_Name = row["CashierQID_Name"];
        let StoreQID = row["StoreQID"];
        let StoreQID_Name = row["StoreQID_Name"];
        let WarehouseQID = row["WarehouseQID"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        let ForTesting = row["ForTesting"];
        let IsDeleted = row["IsDeleted"];
        let IsParked = row["IsParked"];
        let IsFinished = row["IsFinished"];
        let InShift = row["InShift"];
        let Type = row["Type"];
        let Total = row["Total"];
        let Fund = row["Fund"];
        let Inspected = row["Inspected"];


        rowdetails += '<tr class="align-content-center" id="' + RegisterQID + '-' + TransactionQID + '-tr">';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-iSIDField">' + iSID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-CashierQIDField">' + CashierQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-WarehouseQIDField">' + WarehouseQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-TotalField">' + Total + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-FundField">' + Fund + '</td>';


        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (Inspected==='1'||Inspected===true||Inspected==='true')

            rowdetails += '<input type="checkbox" class="custom-control-input" name="' + RegisterQID + '|' + TransactionQID + '" id="' + RegisterQID + '-' + TransactionQID + '-IsInspectedField" onclick="POS_Transactions_SP_Inspected_Upd(this.name)" checked >';
        else 
            rowdetails += '<input type="checkbox" class="custom-control-input" name="' + RegisterQID + '|' + TransactionQID + '" id="' + RegisterQID + '-' + TransactionQID + '-IsInspectedField" onclick="POS_Transactions_SP_Inspected_Upd(this.name)"  >';

        rowdetails += '<label class="custom-control-label" for="' + RegisterQID + '-' + TransactionQID + '-IsInspectedField">&nbsp;</label>';

        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (IsFinished === 'True')
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + RegisterQID + '-' + TransactionQID + '-IsFinishedField" checked disabled="">';
        else
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + RegisterQID + '-' + TransactionQID + '-IsFinishedField" disabled="">';
        rowdetails += '<label class="custom-control-label" for="' + RegisterQID + '-' + TransactionQID + '-IsFinishedField">&nbsp;</label>';

        rowdetails += '</div></td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + RegisterQID + '|' + TransactionQID + '" onclick="TransactionDetails_Qry(this.name); " data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-eye"></i></a>';
        //end table row
        rowdetails += '</td>';

        //rownumber++;
        rowdetails += '</tr>';

    }

    $('#tbodyTransactions').append(rowdetails);

}



function POS_Transactions_SP_Inspected_Upd(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    let PKs = argu.split('|');
    let RegisterQID = PKs[0];
    let TransactionQID = PKs[1];

    argument.push(RegisterQID); //iQID 0
    argument.push(TransactionQID); //iQID 1
    let SID = 0;
    argument.push(SID); //2

    let isChecked = document.getElementById( RegisterQID + '-' + TransactionQID + '-IsInspectedField').checked;

    let Inspected = '';
    if (isChecked)
        Inspected = true;
    else
        Inspected = false;
    argument.push(Inspected); //13


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Transaction_Delivery.asmx/POS_Transactions_SP_Inspected_Upd";
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                var req = JSON.parse(response.d);
                alert(req.iMessage, req.iClass);
                Transactions_Qry();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransaction_Delivery", "before");
            }
        });
    

}



//View
function TransactionDetails_Qry(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);

    let arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let argument = [];

    jQuery('#rowDetails').html('');
    jQuery('#rowSecutity').html('');
    jQuery('#headerSIDLbl').html('');
    jQuery('#headerVIDLbl').html('');

    let PKs = argu.split('|');
    let RegisterQID = PKs[0];
    let TransactionQID = PKs[1];

    argument.push(RegisterQID); //RegisterQID
    argument.push(TransactionQID); //TransactionQID
    argument.push(''); //ReceiptQID
    argument.push(''); //ReasonQID
    argument.push(''); //StoreQID
    argument.push(''); //CashierQID
    argument.push(''); //CustomerQID
    argument.push(''); //PriceTierQID
    argument.push(''); //TaxQID
    argument.push(''); //CurrencyQID
    argument.push(''); //ManualDiscountQID
    argument.push(''); //CustomerDiscountQID
    argument.push(''); //PromotionDiscountQID
    argument.push(''); //CouponQID
    argument.push(''); //VoucherQID
    argument.push(''); //PointQID
    argument.push(''); //OriginalRegisterQID
    argument.push(''); //OriginalTransactionQID
    argument.push(''); //WarehouseQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions.asmx/iPOS_Transactions_Sp_ViewDetails";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                ViewTransaction_Details(response.d);
                Transaction_Items_Qry(RegisterQID, TransactionQID);
                Transaction_Funds_Qry(RegisterQID, TransactionQID);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        }
    );
}

function ViewTransaction_Details(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    $('#rowDetails').html('');
    $('#rowSecutity').html('');

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);
    let RegisterQID = row["RegisterQID"];
    let TransactionQID = row["TransactionQID"];
    let iSID = row["iSID"];
    let iVID = row["iVID"];
    let TransactionDateTime = row["TransactionDateTime"];
    let StartDateTime = row["StartDateTime"];
    let EndDateTime = row["EndDateTime"];
    let DateTime = row["DateTime"];
    let ReceiptQID = row["ReceiptQID"];
    let Type = row["Type"];
    let ReferenceID = row["ReferenceID"];
    let ReferenceDate = row["ReferenceDate"];
    let ReasonQID = row["ReasonQID"];
    let StoreQID = row["StoreQID"];
    let CashierQID = row["CashierQID"];
    let SalesmanCount = row["SalesmanCount"];
    let CustomerQID = row["CustomerQID"];
    let CustomerName = row["CustomerName"];
    let PriceTierQID = row["PriceTierQID"];
    let TaxQID = row["TaxQID"];
    let CurrencyQID = row["CurrencyQID"];
    let CurrencyRateID = row["CurrencyRateID"];
    let CurrencyRate = row["CurrencyRate"];
    let ItemTotal = row["ItemTotal"];
    let LocalItemTotal = row["LocalItemTotal"];
    let ItemTaxes = row["ItemTaxes"];
    let LocalItemTaxes = row["LocalItemTaxes"];
    let ManualDiscountQID = row["ManualDiscountQID"];
    let ManualDiscountPercentage = row["ManualDiscountPercentage"];
    let ManualDiscount = row["ManualDiscount"];
    let LocalManualDiscount = row["LocalManualDiscount"];
    let ItemDiscount = row["ItemDiscount"];
    let LocalItemDiscount = row["LocalItemDiscount"];
    let CustomerDiscountQID = row["CustomerDiscountQID"];
    let CustomerDiscountPercentage = row["CustomerDiscountPercentage"];
    let CustomerDiscount = row["CustomerDiscount"];
    let LocalCustomerDiscount = row["LocalCustomerDiscount"];
    let PromotionDiscountQID = row["PromotionDiscountQID"];
    let PromotionDiscountPercentage = row["PromotionDiscountPercentage"];
    let PromotionDiscount = row["PromotionDiscount"];
    let LocalPromotionDiscount = row["LocalPromotionDiscount"];
    let Discount = row["Discount"];
    let LocalDiscount = row["LocalDiscount"];
    let CouponQID = row["CouponQID"];
    let CouponValue = row["CouponValue"];
    let LocalCouponValue = row["LocalCouponValue"];
    let VoucherQID = row["VoucherQID"];
    let VoucherValue = row["VoucherValue"];
    let LocalVoucherValue = row["LocalVoucherValue"];
    let PointQID = row["PointQID"];
    let Rounding = row["Rounding"];
    let LocalRounding = row["LocalRounding"];
    let Total = row["Total"];
    let LocalTotal = row["LocalTotal"];
    let Description = row["Description"];
    let OriginalRegisterQID = row["OriginalRegisterQID"];
    let OriginalTransactionQID = row["OriginalTransactionQID"];
    let Remainder = row["Remainder"];
    let LocalRemainder = row["LocalRemainder"];
    let Fund = row["Fund"];
    let LocalFund = row["LocalFund"];
    let WarehouseQID = row["WarehouseQID"];
    let ForTesting = row["ForTesting"];
    let IsDeleted = row["IsDeleted"];
    let IsParked = row["IsParked"];
    let IsFinished = row["IsFinished"];
    let InShift = row["InShift"];
    let PrintCount = row["PrintCount"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let CashierQID_Name = row["CashierQID_Name"];
    let PriceTierQID_Description = row["PriceTierQID_Description"];
    let OriginalTransactionQID_Description = row["OriginalTransactionQID_Description"];
    let CustomerQID_Name = row["CustomerQID_Name"];
    let VoucherQID_Description = row["VoucherQID_Description"];
    let StoreQID_Name = row["StoreQID_Name"];
    let ReasonQID_Description = row["ReasonQID_Description"];
    let PointQID_Description = row["PointQID_Description"];
    let CouponQID_Description = row["CouponQID_Description"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let ManualDiscountQID_Description = row["ManualDiscountQID_Description"];
    let CustomerDiscountQID_Description = row["CustomerDiscountQID_Description"];
    let PromotionDiscountQID_Description = row["PromotionDiscountQID_Description"];
    let TaxQID_Description = row["TaxQID_Description"];
    let ReceiptQID_Name = row["ReceiptQID_Name"];
    let RegisterQID_Name = row["RegisterQID_Name"];
    let WarehouseQID_Name = row["WarehouseQID_Name"];
    let Date = row.iEntryTime;


    jQuery('#headerSIDLbl').html(iSID);
    jQuery('#headerVIDLbl').html(iVID);

    checkBoolean(IsDeleted, IsParked, IsFinished, InShift);

    $('#fileUploadContianer').html('');
    let path = window.location.href.split('/');
    let _Module = 'iStore' + '-' + path[path.length - 1];
    let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceID:|${iSID}|,ReferenceModule:|${_Module}|,SourceQID1:|${RegisterQID}|,SourceQID2:|${TransactionQID}|,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${Date}"
                            width="100%" height="750px"
                        ></iframe>`;
    $('#fileUploadContianer').append(uploadIfame);

    const array =  [
        //{ id: "lblRegisterQID", lblTxt: "RegisterQID", result: RegisterQID },
        //{ id: "lblTransactionQID", lblTxt: "TransactionQID", result: TransactionQID },
        { id: "lbliSID", lblTxt: "iSID", result: iSID },
        { id: "lbliVID", lblTxt: "iVID", result: iVID },
        { id: "lblRegisterQID_Name", lblTxt: "Register", result: RegisterQID_Name },
        { id: "lblCashierQID_Name", lblTxt: "Cashier", result: CashierQID_Name },
        { id: "lblStoreQID_Name", lblTxt: "Store Name", result: StoreQID_Name },
        { id: "lblWarehouseQID_Name", lblTxt: "Warehouse", result: WarehouseQID_Name },
        { id: "lblReceiptQID_Name", lblTxt: "Receipt", result: ReceiptQID_Name },
        { id: "lblCustomerQID_Name", lblTxt: "Customer", result: CustomerQID_Name },
        //{ id: "lblTransactionDateTime", lblTxt: "TransactionDateTime", result: TransactionDateTime },
        //{ id: "lblStartDateTime", lblTxt: "StartDateTime", result: StartDateTime },
        //{ id: "lblEndDateTime", lblTxt: "EndDateTime", result: EndDateTime },
        { id: "lblDateTime", lblTxt: "DateTime", result: DateTime },
        //{ id: "lblReceiptQID", lblTxt: "ReceiptQID", result: ReceiptQID },
        { id: "lblType", lblTxt: "Type", result: Type },
        { id: "lblReferenceID", lblTxt: "Reference ID", result: ReferenceID },
        { id: "lblReferenceDate", lblTxt: "Reference Date", result: ReferenceDate },
        //{ id: "lblReasonQID", lblTxt: "ReasonQID", result: ReasonQID },
        //{ id: "lblStoreQID", lblTxt: "StoreQID", result: StoreQID },
        //{ id: "lblCashierQID", lblTxt: "CashierQID", result: CashierQID },
        //{ id: "lblSalesmanCount", lblTxt: "SalesmanCount", result: SalesmanCount },
        //{ id: "lblCustomerQID", lblTxt: "CustomerQID", result: CustomerQID },
        { id: "lblCustomerName", lblTxt: "Customer Name", result: CustomerName },
        //{ id: "lblPriceTierQID", lblTxt: "PriceTierQID", result: PriceTierQID },
        //{ id: "lblTaxQID", lblTxt: "TaxQID", result: TaxQID },
        //{ id: "lblCurrencyQID", lblTxt: "CurrencyQID", result: CurrencyQID },
        //{ id: "lblCurrencyRateID", lblTxt: "CurrencyRateID", result: CurrencyRateID },
        //{ id: "lblCurrencyRate", lblTxt: "CurrencyRate", result: CurrencyRate },
        { id: "lblItemTotal", lblTxt: "Item Total", result: ItemTotal },
        //{ id: "lblLocalItemTotal", lblTxt: "LocalItemTotal", result: LocalItemTotal },
        { id: "lblItemTaxes", lblTxt: "ItemTaxes", result: ItemTaxes },
        { id: "lblLocalItemTaxes", lblTxt: "LocalItemTaxes", result: LocalItemTaxes },
        //{ id: "lblManualDiscountQID", lblTxt: "ManualDiscountQID", result: ManualDiscountQID },
        { id: "lblManualDiscountPercentage", lblTxt: "Manual Discount Percentage", result: ManualDiscountPercentage },
        { id: "lblManualDiscount", lblTxt: "Manual Discount", result: ManualDiscount },
        //{ id: "lblLocalManualDiscount", lblTxt: "LocalManualDiscount", result: LocalManualDiscount },
        { id: "lblItemDiscount", lblTxt: "Item Discount", result: ItemDiscount },
        //{ id: "lblLocalItemDiscount", lblTxt: "LocalItemDiscount", result: LocalItemDiscount },
        //{ id: "lblCustomerDiscountQID", lblTxt: "CustomerDiscountQID", result: CustomerDiscountQID },
        { id: "lblCustomerDiscountPercentage", lblTxt: "Customer Discount Percentage", result: CustomerDiscountPercentage },
        { id: "lblCustomerDiscount", lblTxt: "Customer Discount", result: CustomerDiscount },
        //{ id: "lblLocalCustomerDiscount", lblTxt: "LocalCustomerDiscount", result: LocalCustomerDiscount },
        //{ id: "lblPromotionDiscountQID", lblTxt: "PromotionDiscountQID", result: PromotionDiscountQID },
        { id: "lblPromotionDiscountPercentage", lblTxt: "Promotion Discount Percentage", result: PromotionDiscountPercentage },
        { id: "lblPromotionDiscount", lblTxt: "Promotion Discount", result: PromotionDiscount },
        //{ id: "lblLocalPromotionDiscount", lblTxt: "LocalPromotionDiscount", result: LocalPromotionDiscount },
        { id: "lblDiscount", lblTxt: "Discount", result: Discount },
        //{ id: "lblLocalDiscount", lblTxt: "LocalDiscount", result: LocalDiscount },
        //{ id: "lblCouponQID", lblTxt: "CouponQID", result: CouponQID },
        { id: "lblCouponValue", lblTxt: "Coupon Value", result: CouponValue },
        //{ id: "lblLocalCouponValue", lblTxt: "LocalCouponValue", result: LocalCouponValue },
        //{ id: "lblVoucherQID", lblTxt: "VoucherQID", result: VoucherQID },
        { id: "lblVoucherValue", lblTxt: "Voucher Value", result: VoucherValue },
        //{ id: "lblLocalVoucherValue", lblTxt: "LocalVoucherValue", result: LocalVoucherValue },
        //{ id: "lblPointQID", lblTxt: "PointQID", result: PointQID },
        //{ id: "lblRounding", lblTxt: "Rounding", result: Rounding },
        //{ id: "lblLocalRounding", lblTxt: "LocalRounding", result: LocalRounding },
        { id: "lblTotal", lblTxt: "Total", result: Total },
        //{ id: "lblLocalTotal", lblTxt: "LocalTotal", result: LocalTotal },
        { id: "lblDescription", lblTxt: "Description", result: Description },
        //{ id: "lblOriginalRegisterQID", lblTxt: "OriginalRegisterQID", result: OriginalRegisterQID },
        //{ id: "lblOriginalTransactionQID", lblTxt: "OriginalTransactionQID", result: OriginalTransactionQID },
        { id: "lblRemainder", lblTxt: "Remainder", result: Remainder },
        { id: "lblLocalRemainder", lblTxt: "LocalRemainder", result: LocalRemainder },
        { id: "lblFund", lblTxt: "Fund", result: Fund },
        //{ id: "lblLocalFund", lblTxt: "LocalFund", result: LocalFund },
        //{ id: "lblWarehouseQID", lblTxt: "WarehouseQID", result: WarehouseQID },
        //{ id: "lblForTesting", lblTxt: "ForTesting", result: ForTesting },
        //{ id: "lblIsDeleted", lblTxt: "IsDeleted", result: IsDeleted },
        //{ id: "lblIsParked", lblTxt: "IsParked", result: IsParked },
        //{ id: "lblIsFinished", lblTxt: "IsFinished", result: IsFinished },
        //{ id: "lblInShift", lblTxt: "InShift", result: InShift },
        //{ id: "lblPrintCount", lblTxt: "PrintCount", result: PrintCount },
        { id: "lblPriceTierQID_Description", lblTxt: "Price Tier", result: PriceTierQID_Description },
        //{ id: "lblOriginalTransactionQID_Description", lblTxt: "OriginalTransactionQID_Description", result: OriginalTransactionQID_Description },
        { id: "lblVoucherQID_Description", lblTxt: "Voucher", result: VoucherQID_Description },
        //{ id: "lblReasonQID_Description", lblTxt: "ReasonQID_Description", result: ReasonQID_Description },
        //{ id: "lblPointQID_Description", lblTxt: "PointQID_Description", result: PointQID_Description },
        //{ id: "lblCouponQID_Description", lblTxt: "CouponQID_Description", result: CouponQID_Description },
        //{ id: "lblCurrencyQID_Name", lblTxt: "CurrencyQID_Name", result: CurrencyQID_Name },
        //{ id: "lblManualDiscountQID_Description", lblTxt: "ManualDiscountQID_Description", result: ManualDiscountQID_Description },
        //{ id: "lblCustomerDiscountQID_Description", lblTxt: "CustomerDiscountQID_Description", result: CustomerDiscountQID_Description },
        //{ id: "lblPromotionDiscountQID_Description", lblTxt: "PromotionDiscountQID_Description", result: PromotionDiscountQID_Description },
        //{ id: "lblTaxQID_Description", lblTxt: "TaxQID_Description", result: TaxQID_Description },
    ];

    const scurityArray =  [
        { id: "lbliEntry", lblTxt: "iEntry", result: iEntry },
        { id: "lbliEntryTime", lblTxt: "iEntryTime", result: iEntryTime },
        { id: "lbliEntrySystem", lblTxt: "iEntrySystem", result: iEntrySystem },
        { id: "lbliEntryDevice", lblTxt: "iEntryDevice", result: iEntryDevice },
        { id: "lbliModify", lblTxt: "iModify", result: iModify },
        { id: "lbliModifyTime", lblTxt: "iModifyTime", result: iModifyTime },
        { id: "lbliModifySystem", lblTxt: "iModifySystem", result: iModifySystem },
        { id: "lbliModifyDevice", lblTxt: "iModifyDevice", result: iModifyDevice },
    ];

    let rowdetails = '';

    for (c = 0; c < array.length; ++c) {
        let item = array[c];
        let txt = item.result;
        if (txt === '')
            txt = '---';
        rowdetails += `
            <div class="col-3" id="div-${item.id}">
                <p>${item.lblTxt}: <label id="${item.id}" class="text-info border border-info rounded ml-3 mt-1 p-1 w-100 text-center">${txt}</label></p>
            </div>
        `;
    }
    $('#rowDetails').append(rowdetails);

    let securitydetails = '';

    for (c = 0; c < scurityArray.length; ++c) {
        let item = scurityArray[c];
        let txt = item.result;
        if (txt === '')
            txt = '---';
        securitydetails += `
            <div class="col-4" id="div-${item.id}">
                <p>${item.lblTxt}: <label id="${item.id}" class="text-info border border-info rounded ml-3 mt-1 p-1 w-100 text-center">${txt}</label></p>
            </div>
        `;
    }
    $('#rowSecutity').append(securitydetails);
}

function checkBoolean(IsDeleted, IsParked, IsFinished, InShift) {
    if (IsDeleted === 'True') {
        $("#labelIsDeleted").addClass(["text-danger"]);
        $("#labelIsDeleted").addClass(["border-danger"]);
        $("#labelIsDeleted").removeClass(["text-secondary"]);
        $("#labelIsDeleted").removeClass(["border-secondary"]);
    }
    else {
        $("#labelIsDeleted").removeClass(["text-danger"]);
        $("#labelIsDeleted").removeClass(["border-danger"]);
        $("#labelIsDeleted").addClass(["text-secondary"]);
        $("#labelIsDeleted").addClass(["border-secondary"]);
    }
    if (IsParked === 'True') {
        $("#labelIsParked").addClass(["text-warning"]);
        $("#labelIsParked").addClass(["border-warning"]);
        $("#labelIsParked").removeClass(["text-secondary"]);
        $("#labelIsParked").removeClass(["border-secondary"]);
    }
    else {
        $("#labelIsParked").removeClass(["text-warning"]);
        $("#labelIsParked").removeClass(["border-warning"]);
        $("#labelIsParked").addClass(["text-secondary"]);
        $("#labelIsParked").addClass(["border-secondary"]);
    }
    if (InShift === 'True') {
        $("#labelInShift").addClass(["text-warning"]);
        $("#labelInShift").addClass(["border-warning"]);
        $("#labelInShift").removeClass(["text-secondary"]);
        $("#labelInShift").removeClass(["border-secondary"]);
    }
    else {
        $("#labelInShift").removeClass(["text-warning"]);
        $("#labelInShift").removeClass(["border-warning"]);
        $("#labelInShift").addClass(["text-secondary"]);
        $("#labelInShift").addClass(["border-secondary"]);
    }
    if (IsFinished === 'True') {
        $("#labelIsFinished").addClass(["text-danger"]);
        $("#labelIsFinished").addClass(["border-danger"]);
        $("#labelIsFinished").removeClass(["text-secondary"]);
        $("#labelIsFinished").removeClass(["border-secondary"]);
    }
    else {
        $("#labelIsFinished").removeClass(["text-danger"]);
        $("#labelIsFinished").removeClass(["border-danger"]);
        $("#labelIsFinished").addClass(["text-secondary"]);
        $("#labelIsFinished").addClass(["border-secondary"]);
    }
}

function Transaction_Items_Qry(RegisterQID, TransactionQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);

    let arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let argument = [];
    argument.push(RegisterQID); //RegisterQID
    argument.push(TransactionQID); //TransactionQID
    argument.push(''); //SID
    argument.push(''); //ReasonQID
    argument.push(''); //ItemQID
    argument.push(''); //CopyID
    argument.push(''); //UomQID
    argument.push(''); //PackageQID
    argument.push(''); //BatchID
    argument.push(''); //BatchSID
    argument.push(''); //SalesmenQID
    argument.push(''); //ExtensionQID
    argument.push(''); //ValueQID
    argument.push(''); //WarehouseQID
    argument.push(''); //PriceTierQID
    argument.push(''); //ManualDiscountQID
    argument.push(''); //CustomerDiscountQID
    argument.push(''); //PromotionQID
    argument.push(''); //PromotionDiscountQID
    argument.push(''); //TaxQID
    argument.push(''); //OriginalRegisterQID
    argument.push(''); //OriginalTransactionQID
    argument.push(''); //OriginalSID
    argument.push(''); //Top
    argument.push('[IsError] = 0'); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transaction_Items.asmx/iPOS_Transactions_Items_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                ShowTransactionItems(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactionItems", "before");
            }
        }
    );
}

function ShowTransactionItems(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransactionItems').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionItems", "before");
        return;
    }
    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        let RegisterQID = row["RegisterQID"];
        let TransactionQID = row["TransactionQID"];
        let SID = row["SID"];

        let DateTime = row["DateTime"];

        let BarCode = row["BarCode"];
        let ItemName = row["ItemName"];
        let ItemQID_Name = row["ItemQID_Name"];
        let ItemQID_Description = row["ItemQID_Description"];
        let ItemQID_iUID = row["ItemQID_iUID"];

        let Quantity = row["Quantity"];
        let GeneratedQuantity = row["GeneratedQuantity"];
        let AvailableQuantity = row["AvailableQuantity"];
        let TotalQuantity = row["TotalQuantity"];

        let OnHandQuantity = row["OnHandQuantity"];
        let ForecastOnHandQuantity = row["ForecastOnHandQuantity"];
        let PriceTierQID_Description = row["PriceTierQID_Description"];


        let Price = row["Price"];
        let ManualPrice = row["ManualPrice"];
        let ManualDiscountPercentage = row["ManualDiscountPercentage"];
        let ManualDiscount = row["ManualDiscount"];


        let TotalDiscountPercentage = row["TotalDiscountPercentage"];
        let TotalDiscount = row["TotalDiscount"];
        let TaxPercentage = row["TaxPercentage"];
        let ItemTaxes = row["ItemTaxes"];

        let NetPrice = row["NetPrice"];
        let TotalPrice = row["TotalPrice"];
        let NetPriceAfterTax = row["NetPriceAfterTax"];
        let NetTotalPriceAfterTax = row["NetTotalPriceAfterTax"];



        rowdetails += '<tr class="align-content-center" id="' + RegisterQID + '-' + TransactionQID + '-' + SID +'-Itemtr">';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-ItemField">' +
            `<div class="row">
               <div class="col-12">
                   <span>${ItemName} ${BarCode}</span>
               </div>
                <div class="col-12">
                     <span>${ItemQID_iUID} - ${ItemQID_Name}</span>
                </div>
                <div class="col-12">
                     <span>${ItemQID_Description}</span>
                </div>
            </div>`
         + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-QuantityField">' +
            `<div class="row">
               <div class="col-12">
                   <span>Quantity: ${Quantity}</span>
               </div>
                <div class="col-12">
                     <span>Generated: ${GeneratedQuantity}</span>
                </div>
                <div class="col-12">
                     <span>Available: ${AvailableQuantity}</span>
                </div>
                <div class="col-12">
                     <span>Total: ${TotalQuantity}</span>
                </div>
            </div>`
            + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-OnHandField">' +
            `<div class="row">
               <div class="col-12">
                   <span>Quantity: ${OnHandQuantity}</span>
               </div>
                <div class="col-12">
                     <span>Forecast: ${ForecastOnHandQuantity}</span>
                </div>
                <div class="col-12">
                     <span>Price Tier: ${PriceTierQID_Description}</span>
                </div>
            </div>`
            + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-PriceField">' +
            `<div class="row">
               <div class="col-12">
                   <span>Price: ${Price}</span>
               </div>
                <div class="col-12">
                     <span>Manual Price: ${ManualPrice}</span>
                </div>
                <div class="col-12">
                     <span>Manual Discount: ${ManualDiscount} - ${ManualDiscountPercentage}%</span>
                </div>
            </div>`
            + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-DiscountField">' +
            `<div class="row">
               <div class="col-12">
                   <span>Total Discount: ${TotalDiscount} - ${TotalDiscountPercentage}%</span>
               </div>
                <div class="col-12">
                     <span>Item Taxes: ${ItemTaxes} - ${TaxPercentage}%</span>
                </div>
            </div>`
            + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-TaxField">' +
            `<div class="row">
               <div class="col-12">
                   <span>Total Price: ${TotalPrice} - Net Price: ${NetPrice}</span>
               </div>
                <div class="col-12">
                     <span>Net Price After Tax: ${NetPriceAfterTax}</span>
                </div>
                <div class="col-12">
                     <span>Net Total Price After Tax: ${NetTotalPriceAfterTax}</span>
                </div>
            </div>`
            + '</td>';

        rowdetails += '</tr>';
    }
    $('#tbodyTransactionItems').append(rowdetails);

}

function Transaction_Funds_Qry(RegisterQID, TransactionQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);

    let arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let argument = [];
    argument.push(RegisterQID); //RegisterQID
    argument.push(TransactionQID); //TransactionQID
    argument.push(''); //SID
    argument.push(''); //MachineQID
    argument.push(''); //VoucherQID
    argument.push(''); //CouponQID
    argument.push(''); //CurrencyQID
    argument.push(''); //CollectorQID
    argument.push(''); //ChartQID
    argument.push(''); //EntryQID
    argument.push(''); //DetailID
    argument.push(''); //ReconcileRegisterQID
    argument.push(''); //ReconcileCashierQID
    argument.push(''); //Top
    argument.push(''); //Where
    argument.push(''); //Keyword
    argument.push(''); //Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transaction_Funds.asmx/iPOS_Transaction_Funds_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                ShowTransactionFunds(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        }
    );
}

function ShowTransactionFunds(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyTransactionFunds').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactionFunds", "before");
        return;
    }
    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        let RegisterQID = row["RegisterQID"];
        let TransactionQID = row["TransactionQID"];
        let SID = row["SID"];
        let Sign = row["Sign"];
        let Value = row["Value"];
        let Source = row["Source"];
        let Source_iUID = row["Source_iUID"];
        let Source_Value = row["Source_Value"];
        let Source_ReconciledValue = row["Source_ReconciledValue"];
        let Source_AvailableValue = row["Source_AvailableValue"];
        let Source_Description = row["Source_Description"];

        rowdetails += '<tr class="align-content-center" id="' + RegisterQID + '-' + TransactionQID + '-Fundtr">';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-SIDField">' + SID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-SignField">' + Sign + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-ValueField">' + Value + '</td>';

        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-' + SID + '-SourceField">' +
            `<div class="row">
               <div class="col-12">
                   <span>${Source}</span>
               </div>
                <div class="col-12">
                     <span>ID: ${Source_iUID} - Value: ${Source_Value}</span>
                </div>
                <div class="col-12">
                     <span>Reconciled Value: ${Source_ReconciledValue} - Available Value: ${Source_AvailableValue}</span>
                </div>
                <div class="col-11">
                     <br><span>${Source_Description}</span>
                </div>
            </div>`
            + '</td>';

        rowdetails += '</tr>';
    }
    $('#tbodyTransactionFunds').append(rowdetails);

}

//Filters
function filterRegisterCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadRegistersFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push(''); //StoreQID
    argument.push(''); //PriceTierQID
    argument.push(''); //DefaultCustomerQID
    argument.push(''); //CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Registers_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initRegisterFilterCommands(response.d);
                jQuery('#loadRegistersFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByRegister", "before");
            }
        });


}
function initRegisterFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupRegisterfiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByRegister", "before");
        return;
    }

    let registeroption = '<optgroup id="optgroupRegisterfiltersoptions" label="Register List">\n';

    if (rows.iData.length === 0) {
        registeroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let iUID = row["iUID"];
        registeroption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    registeroption += '</optgroup>';
    jQuery('#FilterByRegister').append(registeroption);

}

function filterWarehouseCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadWarehouseFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Warehouses_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initWarehouseFilterCommands(response.d);
                jQuery('#loadWarehouseFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByWarehouse", "before");
            }
        });


}
function initWarehouseFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupWarehousefiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByWarehouse", "before");
        return;
    }

    let warehouseoption = '<optgroup id="optgroupWarehousefiltersoptions" label="Warehouse List">\n';

    if (rows.iData.length === 0) {
        warehouseoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let iUID = row["iUID"];
        warehouseoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    warehouseoption += '</optgroup>';
    jQuery('#FilterByWarehouse').append(warehouseoption);

}

function filterStoreCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadStoreFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push(''); //DefaultCustomerQID
    argument.push(''); //PriceTierQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Stores_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initStoreFilterCommands(response.d);
                jQuery('#loadStoreFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByStore", "before");
            }
        });


}
function initStoreFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupStorefiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByStore", "before");
        return;
    }

    let storeoption = '<optgroup id="optgroupStorefiltersoptions" label="Store List">\n';

    if (rows.iData.length === 0) {
        storeoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let iUID = row["iUID"];
        storeoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    storeoption += '</optgroup>';
    jQuery('#FilterByStore').append(storeoption);

}

function filterCashierCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadCashierFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Cashiers_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initCashierFilterCommands(response.d);
                jQuery('#loadCashierFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByCashier", "before");
            }
        });


}
function initCashierFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupCashierfiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByCashier", "before");
        return;
    }

    let cashieroption = '<optgroup id="optgroupCashierfiltersoptions" label="Cashier List">\n';

    if (rows.iData.length === 0) {
        cashieroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let iUID = row["iUID"];
        cashieroption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    cashieroption += '</optgroup>';
    jQuery('#FilterByCashier').append(cashieroption);

}

function filterCustomerCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadCustomerFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push(''); //StoreQID
    argument.push(''); //PriceTierQID
    argument.push(''); //TaxQID
    argument.push(''); //CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Customers_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initCustomerFilterCommands(response.d);
                jQuery('#loadCustomerFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByCustomer", "before");
            }
        });


}
function initCustomerFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupCustomerfiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByCustomer", "before");
        return;
    }

    let customeroption = '<optgroup id="optgroupCustomerfiltersoptions" label="Customer List">\n';

    if (rows.iData.length === 0) {
        customeroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let iUID = row["iUID"];
        customeroption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    customeroption += '</optgroup>';
    jQuery('#FilterByCustomer').append(customeroption);

}

function filterCouponCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadCouponFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Coupons_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initCouponFilterCommands(response.d);
                jQuery('#loadCouponFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByCoupon", "before");
            }
        });


}
function initCouponFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupCouponfiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByCoupon", "before");
        return;
    }

    let couponoption = '<optgroup id="optgroupCouponfiltersoptions" label="Coupon List">\n';

    if (rows.iData.length === 0) {
        couponoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        let iUID = row["iUID"];
        couponoption += '<option value="' + iQID + '">' + iUID + ' - ' + Description + '</option>\n';
    }
    couponoption += '</optgroup>';
    jQuery('#FilterByCoupon').append(couponoption);

}

function filterVoucherCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadVoucherFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Vouchers_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initVoucherFilterCommands(response.d);
                jQuery('#loadVoucherFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByVoucher", "before");
            }
        });


}
function initVoucherFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupVoucherfiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByVoucher", "before");
        return;
    }

    let voucheroption = '<optgroup id="optgroupVoucherfiltersoptions" label="Voucher List">\n';

    if (rows.iData.length === 0) {
        voucheroption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        let iUID = row["iUID"];
        voucheroption += '<option value="' + iQID + '">' + iUID + ' - ' + Description + '</option>\n';
    }
    voucheroption += '</optgroup>';
    jQuery('#FilterByVoucher').append(voucheroption);

}

function filterReceiptCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadReceiptFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(''); //iQID
    argument.push(''); //OriginalReceiptQID
    argument.push(''); //PriceTierQID
    argument.push(''); //CurrencyQID
    argument.push('');//Top
    argument.push('Type = 2');//Where
    argument.push('');//Keyword
    argument.push('Order By [Name] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/POS_Receipts_Sp_Qry";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            //async: "true",
            //cache: "false",
            success: function (response) {
                initReceiptFilterCommands(response.d);
                jQuery('#loadReceiptFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByReceipt", "before");
            }
        });


}
function initReceiptFilterCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupReceiptfiltersoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByReceipt", "before");
        return;
    }

    let Receiptption = '<optgroup id="optgroupCustomerfiltersoptions" label="Receipt List">\n';

    if (rows.iData.length === 0) {
        Receiptption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let iUID = row["iUID"];
        Receiptption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    Receiptption += '</optgroup>';
    jQuery('#FilterByReceipt').append(Receiptption);

}

