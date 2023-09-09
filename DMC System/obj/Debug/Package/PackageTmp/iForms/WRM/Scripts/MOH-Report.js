jQuery(window).ready(
    function () {
        Init();
    }
);

//init
function Init() {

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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function Get_Transaction() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];
    argument.push('');//WarehouseQID
    argument.push('');//iQID
    argument.push('');//RepQID
    argument.push('');//GranteeQID
    argument.push('');//ImpactWarehouseQID
    argument.push('');//ImpactQID
    argument.push('');//BatchQID
    argument.push('');//KeeperQID
    argument.push('');//ConfirmKeeperQID
    argument.push('Top 1');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    if (faltyValue(Keyword)) {
        alert('Please Enter Transaction IUID');
        return;
    }
    argument.push('%' + Keyword + '%');//Keyword
    argument.push('');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transactions.asmx/iWrm_Transactions_Sp_Qry";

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
                ViewTransactions(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });


}

function ViewTransactions(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    if (rows.iData.length === 1) {
        let stringRow = JSON.stringify(rows.iData[0]);
        let row = JSON.parse(stringRow);

        let WarehouseQID = row["WarehouseQID"];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Description = row["Description"];
        let DateTime = row["DateTime"];
        let ReserveEndDateTime = row["ReserveEndDateTime"];
        let RepQID = row["RepQID"];
        let GranteeQID = row["GranteeQID"];
        let ImpactWarehouseQID = row["ImpactWarehouseQID"];
        let ImpactQID = row["ImpactQID"];
        let Impact = row["Impact"];
        let ExtraCost = row["ExtraCost"];
        let UnitCost = row["UnitCost"];
        let ChangeDateTime = row["ChangeDateTime"];
        let BatchQID = row["BatchQID"];
        let IsConfirmed = row["IsConfirmed"];
        let KeeperQID = row["KeeperQID"];
        let ConfirmKeeperQID = row["ConfirmKeeperQID"];
        let IsDeleted = row["IsDeleted"];
        let IsClosed = row["IsClosed"];
        let iAccountQID = row["iAccountQID"];
        let iEntry = row["iEntry"];
        let iEntryTime = row["iEntryTime"];
        let iEntrySystem = row["iEntrySystem"];
        let iEntryDevice = row["iEntryDevice"];
        let iModify = row["iModify"];
        let iModifyTime = row["iModifyTime"];
        let iModifySystem = row["iModifySystem"];
        let iModifyDevice = row["iModifyDevice"];

        let WarehouseQID_Name = row["WarehouseQID_Name"];
        let GranteeQID_Name = row["GranteeQID_Name"];
        let ImpactWarehouseQID_Name = row["ImpactWarehouseQID_Name"];
        let ImpactQID_Name = row["ImpactQID_Name"];
        let BatchQID_Description = row["BatchQID_Description"];
        let KeeperQID_Note = row["KeeperQID_Note"];
        let ConfirmKeeperQID_Note = row["ConfirmKeeperQID_Note"];

        $('#inputhiddenWarehouse').val(WarehouseQID);
        $('#inputhiddenWRMTransaction').val(iQID);
        $('#inputhiddenImpact').val(ImpactQID);
        $('#inputhiddenGrantee').val(GranteeQID);
        $('#inputIUID').val(iUID);
        $('#inputImpactQID_Name').val(ImpactQID_Name);
        $('#inputDateTime').val(DateTime);
        $('#inputGranteeQID_Name').val(GranteeQID_Name);
        $('#textareaDescription').val(Description);

        Items_Qry(WarehouseQID, iQID);
    }
    
}

//Qry
function Items_Qry(WarehouseQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#tbodyPOSTransactions').html('');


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
    argument.push(''); //iStoreQID
    argument.push(WarehouseQID); //WarehouseQID
    argument.push('');//Top
    argument.push("iQID = '" + iQID + "'");//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/POS_Transaction.asmx/iWrm_Transaction_POS_Transactions_Sp_Qry";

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
                POS_Transaction(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });

    $("#ReceiversLoad").addClass(["d-none"]);
}

function Clear() {
    $('#tbodyPOSTransactions').html('');
    $('#inputSearch').val('');
    $('#inputhiddenWarehouse').val('');
    $('#inputhiddenWRMTransaction').val('');
    $('#inputhiddenImpact').val('');
    $('#inputhiddenGrantee').val('');
    $('#inputIUID').val('');
    $('#inputImpactQID_Name').val('');
    $('#inputDateTime').val('');
    $('#inputGranteeQID_Name').val('');
    $('#textareaDescription').val('');
}

function Transactions_Delete(argu) {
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

    var Argus = argu.split('|');
    let RegisterQID = Argus[0];
    let TransactionQID = Argus[1];

    argument.push(RegisterQID);//RegisterQID  
    argument.push(TransactionQID);//TransactionQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/POS_Transaction.asmx/iWrm_Transaction_POS_Transactions_Sp_Del";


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
                jQuery('#' + RegisterQID + '-' + TransactionQID + '-tr').remove();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });

}

function Finish_Transaction() {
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

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let TransactionQID = $('#inputhiddenWRMTransaction').val();

    argument.push(WarehouseQID);//WarehouseQID  
    argument.push(TransactionQID);//TransactionQID     


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/POS_Transaction.asmx/iWrm_Transaction_POS_Transactions_Sp_Finish";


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
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
                //Clear();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });

}

function Preview_Transaction() {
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

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let iQID = $('#inputhiddenWRMTransaction').val();

    argument.push(WarehouseQID);//WarehouseQID  
    argument.push(iQID);//iQID     


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/POS_Transaction.asmx/iWrm_Transaction_POS_Transactions_Sp_Preview";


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
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });

}

function Link_Transaction() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#TransactionLoad").removeClass(["d-none"]);
    var argument = [];

    let WarehouseQID = $('#inputhiddenWarehouse').val();
    let iQID = $('#inputhiddenWRMTransaction').val();
    let iSID = $('#inputLink').val();

    argument.push(WarehouseQID);//WarehouseQID  
    argument.push(iQID);//iQID     
    argument.push(iSID);//iSID     


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Wrm/POS_Transaction.asmx/iWrm_Transaction_POS_Transactions_Link";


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
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divTransactions", "before");
                POS_Transaction(response.d);
                $("#TransactionLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });

}


function POS_Transaction(result) {
    var rows = JSON.parse(result);

    var rownumber = 1;


    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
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
        let ReasonQID = row["ReasonQID"];
        let StoreQID = row["StoreQID"];
        let CashierQID = row["CashierQID"];
        let SalesmanCount = row["SalesmanCount"];
        let CustomerQID = row["CustomerQID"];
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
        let ForTesting = row["ForTesting"];
        let IsDeleted = row["IsDeleted"];
        let IsParked = row["IsParked"];
        let PosIsFinished = row["PosIsFinished"];
        let InShift = row["InShift"];
        let PrintCount = row["PrintCount"];
        let iAccountQID = row["iAccountQID"];
        let ReferenceID = row["ReferenceID"];
        let ReferenceDate = row["ReferenceDate"];
        let ETAStatus = row["ETAStatus"];
        let EtaUUID = row["EtaUUID"];
        let CustomerName = row["CustomerName"];
        let iStoreQID = row["iStoreQID"];
        let WarehouseQID = row["WarehouseQID"];
        let iQID = row["iQID"];
        let IsFinished = row["IsFinished"];
        let iLangiSID = row["iLangiSID"];
        let iLangiVID = row["iLangiVID"];
        let iStoreQID_Notes = row["iStoreQID_Notes"];
        let iLangiStoreQID_Notes = row["iLangiStoreQID_Notes"];
        let WarehouseQID_Name = row["WarehouseQID_Name"];
        let iLangWarehouseQID_Name = row["iLangWarehouseQID_Name"];
        let ContactQID_Name = row["ContactQID_Name"];

        rowdetails += '<tr class="align-content-center" id="' + RegisterQID + '-' + TransactionQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-iSIDField"><a href="#">' + iSID + '</a></td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-DateTimeField">' + DateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-CustomerNameField">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-TotalField">' + Total + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-ReferenceIDField">' + ReferenceID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + RegisterQID + '-' + TransactionQID + '-ReferenceDateField">' + ReferenceDate + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        if (!isTruth(IsFinished)) {
            rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" name="' + RegisterQID + '|' + TransactionQID + '" onclick="Transactions_Delete(this.name);" type="button"><i class="ti-trash"></i></button>';
        }
        rowdetails += '</td>';
        rownumber++;
        rowdetails += '</tr>';

    }
    $('#tbodyPOSTransactions').append(rowdetails);

}