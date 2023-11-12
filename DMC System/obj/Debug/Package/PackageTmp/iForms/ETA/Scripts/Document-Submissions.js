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
                initIssuersCommands();
                Transactions_Qry();
                filterCashierCommands();
                filterCustomerCommands();
                filterReceiptCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

//ETA Authorization
function initIssuersCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $('#IssuersModal').modal('show');

    var argument = [];
    argument.push(''); //iQID
    argument.push('');//Tops
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Issuers.asmx/iEta_Issuers_Sp_Qry";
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
                initIssuers(response.d);
                $("#loadIssuer").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function initIssuers(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }


    let IssuerData = '';

    if (rows.iData.length === 0) {
        IssuerData += '<p> No Data To Provide</p>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CompanyName = row["CompanyName"];
        let CompanyNameAR = row["CompanyNameAR"];
        let issuerLbl = "jQuery('#aIssuersModal').text('" + CompanyName + "');";
        IssuerData += '<div class="col-md-6 p-2">\n';
        //IssuerData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + issuerLbl + 'AuthorizeETAUser(this.name);">' + CompanyName + '</button>\n';
        IssuerData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + issuerLbl + '">' + CompanyName + '</button>\n';
        IssuerData += '</div>\n';

    }
    jQuery('#IssuerOptions').append(IssuerData);

}
function AuthorizeETAUser(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;
    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);

    let arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(argu); //IssuerQID

    jQuery('#inputhiddenIssuerQID').val(argu);


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Document_Submissions.asmx/iEta_Authorize_User";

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
                ETA_Auth(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
                console.error(err);
            }
        });
}
function ETA_Auth(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    let token = rows.iAuthResponse;
    jQuery('#inputhiddenETAToken').val(token);

}

//Submit Document
function Submit_Document(argu) {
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

    let PKs = argu.split('|');
    let RegisterQID = PKs[0];
    let TransactionQID = PKs[1];

    argument.push(RegisterQID); //RegisterQID
    argument.push(TransactionQID); //TransactionQID
    let IssuerQID = jQuery('#inputhiddenIssuerQID').val();
    argument.push(IssuerQID); //IssuerQID
    let token = jQuery('#inputhiddenETAToken').val();
    argument.push(token); //token

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/ETA/Document_Submissions.asmx/iEta_Submit_Invoice";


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
                console.log(response.d);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
                $("#TransactionLoad").addClass(["d-none"]);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
                $("#TransactionLoad").addClass(["d-none"]);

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

    argument.push(''); //RegisterQID
    argument.push(''); //TransactionQID
    let ReceiptQID = jQuery('#FilterByReceipt').val();
    argument.push(ReceiptQID); //ReceiptQID
    argument.push(''); //ReasonQID
    argument.push(''); //StoreQID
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
    argument.push(''); //CouponQID
    argument.push(''); //VoucherQID
    argument.push(''); //PointQID
    argument.push(''); //OriginalRegisterQID
    argument.push(''); //OriginalTransactionQID
    argument.push(''); //WarehouseQID

    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top

    let Where = "[IsFinished] = 1 AND [Type] = 2";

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

    argument.push(Where);//Where

    let Keyword = jQuery('#inputSearch').val();
    if (Keyword !== '' && Keyword !== undefined && Keyword !== 'undefined') Keyword = Keyword + '%';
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
        let iSID = row["iSID"];
        let ReceiptQID_Name = row["ReceiptQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + RegisterQID + '-' + TransactionQID + '-tr">';

        rowdetails += '<td class="align-middle pl-3"><div class="custom-control custom-checkbox text-center">';
        rowdetails += '<input type="checkbox" class="custom-control-input" id="' + RegisterQID + '-' + TransactionQID + '-SelectedField">';
        rowdetails += '<label class="custom-control-label" for="' + RegisterQID + '-' + TransactionQID + '-SelectedField">&nbsp;</label>';
        rowdetails += '</div></td>';

        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-iSIDField">' + iSID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-CashierQIDField">' + CashierQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-ReceiptQIDField">' + ReceiptQID_Name + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + RegisterQID + '-' + TransactionQID + '-TotalField">' + Total + '</td>';
        rowdetails += '<td class="align-middle text-center" id ="' + RegisterQID + '-' + TransactionQID + '-StatusField">' + '' + '</td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + RegisterQID + '|' + TransactionQID + '" onclick="TransactionDetails_Qry(this.name); " data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-eye"></i></a>';
        rowdetails += '<a class="btn btn-success waves-effect waves-light btn-sm btn-circle m-2" name="' + RegisterQID + '|' + TransactionQID + '" onclick="Submit_Document(this.name); " ><i class="ti-archive"></i></a>';
        //end table row
        rowdetails += '</td>';

        //rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyTransactions').append(rowdetails);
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

    $('.bs-addDef-modal-lg').on('show.bs.modal', function (e) {
        $('#addDefModal-tabs li:first-child a').tab('show');
    })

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
    var srv = "/iServices/Core/Store/Transactions.asmx/iPOS_Transactions_Sp_ViewETADetails";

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

    jQuery('#ETAJSON').html('');
    jQuery('#ETAContent').html('');
    $('#rowDetails').html('');
    $('#rowSecutity').html('');
    $('#rowETAdata').html('');
    clearETAData();

    if (rows.iETAData.length > 0) {
        etaData(rows.iETAData[0]);
        console.log('iETAData', rows.iETAData);
    }

    if (rows.iPOS_Submissions.length > 0) {
        POS_Submissions(rows.iPOS_Submissions[0]);
        console.log('iPOS_Submissions', rows.iPOS_Submissions[0]);
    }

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

    jQuery('#headerSIDLbl').html(iSID);
    jQuery('#headerVIDLbl').html(iVID);

    checkBoolean(IsDeleted, IsParked, IsFinished, InShift);

    const array = [
        { id: "lbliSID", lblTxt: "iSID", result: iSID },
        { id: "lbliVID", lblTxt: "iVID", result: iVID },
        { id: "lblDateTime", lblTxt: "DateTime", result: DateTime },
        { id: "lblType", lblTxt: "Type", result: Type },
        { id: "lblRegisterQID_Name", lblTxt: "Register", result: RegisterQID_Name },
        { id: "lblCashierQID_Name", lblTxt: "Cashier", result: CashierQID_Name },
        { id: "lblStoreQID_Name", lblTxt: "Store Name", result: StoreQID_Name },
        { id: "lblWarehouseQID_Name", lblTxt: "Warehouse", result: WarehouseQID_Name },
        { id: "lblReceiptQID_Name", lblTxt: "Receipt", result: ReceiptQID_Name },
        { id: "lblCustomerQID_Name", lblTxt: "Customer", result: CustomerQID_Name },
        { id: "lblReferenceID", lblTxt: "Reference ID", result: ReferenceID },
        { id: "lblReferenceDate", lblTxt: "Reference Date", result: ReferenceDate },
        { id: "lblCustomerName", lblTxt: "Customer Name", result: CustomerName },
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
function etaData(result) {
    let stringRow = JSON.stringify(result);
    let row = JSON.parse(stringRow);

    let issuer_type = row["issuer type"];
    let issuer_id = row["issuer id"];
    let issuer_name = row["issuer name"];
    let issuer_branchId = row["issuer branchId"];
    let issuer_country = row["issuer country"];
    let issuer_governate = row["issuer governate"];
    let issuer_regionCity = row["issuer regionCity"];
    let issuer_street = row["issuer street"];
    let issuer_buildingNumber = row["issuer buildingNumber"];
    let issuer_postalCode = row["issuer postalCode"];
    let receiver_type = row["receiver type"];
    let receiver_id = row["receiver id"];
    let receiver_name = row["receiver name"];
    let receiver_branchId = row["receiver branchId"];
    let receiver_country = row["receiver country"];
    let receiver_governate = row["receiver governate"];
    let receiver_regionCity = row["receiver regionCity"];
    let receiver_street = row["receiver street"];
    let receiver_buildingNumber = row["receiver buildingNumber"];
    let receiver_postalCode = row["receiver postalCode"];
    let documentType = row["documentType"];
    let documentTypeVersion = row["documentTypeVersion"];
    let dateTimeIssued = row["dateTimeIssued"];
    let taxpayerActivityCode = row["taxpayerActivityCode"];
    let internalId = row["internalId"];
    let totalSalesAmount = row["totalSalesAmount"];
    let totalDiscountAmount = row["totalDiscountAmount"];
    let netAmount = row["netAmount"];
    let taxTotals_taxType = row["taxTotals taxType"];
    let taxTotals_amount = row["taxTotals amount"];
    let purchaseOrderReference = row["purchaseOrderReference"];
    let purchaseOrderDescription = row["purchaseOrderDescription"];
    let salesOrderReference = row["salesOrderReference"];
    let salesOrderDescription = row["salesOrderDescription"];
    let proformaInvoiceNumber = row["proformaInvoiceNumber"];
    let extraDiscountAmount = row["extraDiscountAmount"];
    let totalItemsDiscountAmount = row["totalItemsDiscountAmount"];
    let totalAmount = row["totalAmount"];
    let type_signatures = row["type signatures"];
    let value_signatures = row["value signatures"];
    //let iAccountQID = row["iAccountQID"];
    //let RegisterQID = row["RegisterQID"];
    //let TransactionQID = row["TransactionQID"];
    //let IssuerQID = row["IssuerQID"];
    //let ReceiptQID = row["ReceiptQID"];

    let issuerAddress = issuer_buildingNumber + ', ' + issuer_street + ', ' + issuer_regionCity + '(' + issuer_postalCode + ')' + issuer_governate;
    let receiverAddress = receiver_buildingNumber + ', ' + receiver_street + ', ' + receiver_regionCity + '(' + receiver_postalCode + ')' +  receiver_governate;

    jQuery('#inputdateTimeIssued').val(dateTimeIssued);
    jQuery('#inputinternalId').val(internalId);
    jQuery('#inputtaxpayerActivityCode').val(taxpayerActivityCode);
    jQuery('#inputissuername').val(issuer_name);
    jQuery('#inputissuerbranchId').val(issuer_branchId);
    jQuery('#inputIssuerAddress').val(issuerAddress);
    jQuery('#inputreceivername').val(receiver_name);
    jQuery('#inputReceiverAddress').val(receiverAddress);
    jQuery('#inputpurchaseOrderReference').val(purchaseOrderReference);
    jQuery('#inputsalesOrderReference').val(salesOrderReference);
    jQuery('#inputtotalSalesAmount').val(totalSalesAmount);
    jQuery('#inputtotalDiscountAmount').val(totalDiscountAmount);
    jQuery('#inputextraDiscountAmount').val(extraDiscountAmount);
    jQuery('#inputtotalItemsDiscountAmount').val(totalItemsDiscountAmount);
    jQuery('#inputtaxTotalsAmount').val(taxTotals_amount);
    jQuery('#inputtaxTotalsTaxType').val(taxTotals_taxType);
    jQuery('#inputtotalAmount').val(totalAmount);
    jQuery('#inputnetAmount').val(netAmount);
}
function POS_Submissions(result) {
    let stringRow = JSON.stringify(result);
    let row = JSON.parse(stringRow);

    let _JSON = row["JSON"];
    let _Content = row["Content"];

    jQuery('#ETAJSON').html(_JSON);
    jQuery('#ETAContent').html(_Content);
}

function etaData(result) {
    let stringRow = JSON.stringify(result);
    let row = JSON.parse(stringRow);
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

//function filterWarehouseCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    jQuery('#loadWarehouseFilter').removeClass(["d-none"]);

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];

//    argument.push(''); //iQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [Name] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Warehouses_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initWarehouseFilterCommands(response.d);
//                jQuery('#loadWarehouseFilter').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByWarehouse", "before");
//            }
//        });


//}
//function initWarehouseFilterCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    $("#optgroupWarehousefiltersoptions").remove();

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByWarehouse", "before");
//        return;
//    }

//    let warehouseoption = '<optgroup id="optgroupWarehousefiltersoptions" label="Warehouse List">\n';

//    if (rows.iData.length === 0) {
//        warehouseoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let Name = row["Name"];
//        let iUID = row["iUID"];
//        warehouseoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
//    }
//    warehouseoption += '</optgroup>';
//    jQuery('#FilterByWarehouse').append(warehouseoption);

//}

//function filterStoreCommands() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    jQuery('#loadStoreFilter').removeClass(["d-none"]);

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);
//    var arr = [];
//    arr.push(cred.h);
//    arr.push(cred.m);
//    arr.push(cred.u);

//    var argument = [];

//    argument.push(''); //iQID
//    argument.push(''); //DefaultCustomerQID
//    argument.push(''); //PriceTierQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('Order By [Name] ASC');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Store/Transactions_Filters.asmx/iPOS_Stores_Sp_Qry";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: datastr,
//            contentType: "application/json; charset=utf-8",
//            dataType: "json",
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                initStoreFilterCommands(response.d);
//                jQuery('#loadStoreFilter').addClass(["d-none"]);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err, "Danger", "#FilterByStore", "before");
//            }
//        });


//}
//function initStoreFilterCommands(result) {

//    var rows = JSON.parse(result);
//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    $("#optgroupStorefiltersoptions").remove();

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#FilterByStore", "before");
//        return;
//    }

//    let storeoption = '<optgroup id="optgroupStorefiltersoptions" label="Store List">\n';

//    if (rows.iData.length === 0) {
//        storeoption += '<option value=""> No Data To Provide</option>\n';
//    }

//    for (z = 0; z < rows.iData.length; ++z) {
//        let row = rows.iData[z];
//        let iQID = row["iQID"];
//        let Name = row["Name"];
//        let iUID = row["iUID"];
//        storeoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
//    }
//    storeoption += '</optgroup>';
//    jQuery('#FilterByStore').append(storeoption);

//}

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

//clear 
function clearETAData() {
    jQuery('#inputdateTimeIssued').val('');
    jQuery('#inputinternalId').val('');
    jQuery('#inputtaxpayerActivityCode').val('');
    jQuery('#inputissuername').val('');
    jQuery('#inputissuerbranchId').val('');
    jQuery('#inputIssuerAddress').val('');
    jQuery('#inputreceivername').val('');
    jQuery('#inputReceiverAddress').val('');
    jQuery('#inputpurchaseOrderReference').val('');
    jQuery('#inputsalesOrderReference').val('');
    jQuery('#inputtotalSalesAmount').val('');
    jQuery('#inputtotalDiscountAmount').val('');
    jQuery('#inputextraDiscountAmount').val('');
    jQuery('#inputtotalItemsDiscountAmount').val('');
    jQuery('#inputtaxTotalsAmount').val('');
    jQuery('#inputtaxTotalsTaxType').val('');
    jQuery('#inputtotalAmount').val('');
    jQuery('#inputnetAmount').val('');
}