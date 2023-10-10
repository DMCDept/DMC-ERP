jQuery(window).ready(
    function () {
        InitCashier();
    }
);

//Qry
function Cashier_Qry() {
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
    argument.push('');//iQID   
    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Cashiers.asmx/POS_Cashiers_Sp_Qry";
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
                ShowCashier(response.d);
                ShowCashierResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCashier", "before");
            }
        });


}
function clear_Qry() {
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
    argument.push('');//iQID      
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Cashiers.asmx/POS_Cashiers_Sp_Qry";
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
                ShowCashier(response.d);
                ShowCashierResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCashier", "before");
            }
        });


}

function ShowCashier(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyCashiers').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Cashier_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Cashier_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyCashiers').append(rowdetails);

}
function ShowCashierResults(result) {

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
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//isert or update 
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveCashier();
    }
    else {
        Cashier_update();
    }
}

//view
function Cashier_View(event, iQID) {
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


    argument.push(iQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Cashiers.asmx/POS_Cashiers_Sp_Qry";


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
                if (event === 'ViewCick') {
                    ViewCashier(response.d);
                }
                if (event === 'DeleteCick') {
                    Cashier_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCashier", "before");
            }
        });


}
function ViewCashier(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Nickname = row["Nickname"];
    let Birthdate = row["Birthdate"];

    let ShowPriceTier = row["ShowPriceTier"];
    let ChangePriceTierID = row["ChangePriceTierID"];
    let CreditCard = row["CreditCard"];
    let Cheque = row["Cheque"];
    let Coupon = row["Coupon"];
    let Voucher = row["Voucher"];
    let ParkReceipt = row["ParkReceipt"];
    let PrintParkedReceipt = row["PrintParkedReceipt"];
    let ManualDiscount = row["ManualDiscount"];
    let MaxManualDiscount = row["MaxManualDiscount"];
    let MinManualDiscount = row["MinManualDiscount"];
    let ManualTotalDiscount = row["ManualTotalDiscount"];
    let MaxManualTotalDiscount = row["MaxManualTotalDiscount"];
    let MinManualTotalDiscount = row["MinManualTotalDiscount"];
    let DefineCustomer = row["DefineCustomer"];
    let Qty = row["Qty"];
    let RePrintReceipt = row["RePrintReceipt"];
    let DeleteReceipt = row["DeleteReceipt"];
    let OpenDrawer = row["OpenDrawer"];
    let ItemError = row["ItemError"];
    let AvoidWarehouseBalance = row["AvoidWarehouseBalance"];
    let ShowWarehouseBalance = row["ShowWarehouseBalance"];
    let ItemAdvancedSearch = row["ItemAdvancedSearch"];
    let SalePrivilege = row["SalePrivilege"];
    let ReturnPrivilege = row["ReturnPrivilege"];
    let ExchangePrivilege = row["ExchangePrivilege"];
    let Username = row["Username"];
   
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];



    //basictab 
    if (iQID !== '') {
        jQuery('#optgroupChartQIDoption').html('');
        jQuery('#optgroupChartQIDoption').append('<option value="' + iQID + '">' + Name + '</option>');
        $('#inputhiddeniQID').val(iQID);
    }
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputNickname').val(Nickname);
    jQuery('#inputBirthdate').val(Birthdate);
    if (ShowPriceTier === true || ShowPriceTier === 'True')
        $("#checkboxShowPriceTier").prop("checked", true);
    else
        $("#checkboxShowPriceTier").prop("checked", false);

    if (ChangePriceTierID === true || ChangePriceTierID === 'True')
        $("#checkboxChangePriceTierID").prop("checked", true);
    else
        $("#checkboxChangePriceTierID").prop("checked", false);

    if (CreditCard === true || CreditCard === 'True')
        $("#checkboxCreditCard").prop("checked", true);
    else
        $("#checkboxCreditCard").prop("checked", false);

    if (Cheque === true || Cheque === 'True')
        $("#checkboxCheque").prop("checked", true);
    else
        $("#checkboxCheque").prop("checked", false);

    if (Coupon === true || Coupon === 'True')
        $("#checkboxCoupon").prop("checked", true);
    else
        $("#checkboxCoupon").prop("checked", false);

    if (Voucher === true || Voucher === 'True')
        $("#checkboxVoucher").prop("checked", true);
    else
        $("#checkboxVoucher").prop("checked", false);

    if (ParkReceipt === true || ParkReceipt === 'True')
        $("#checkboxParkReceipt").prop("checked", true);
    else
        $("#checkboxParkReceipt").prop("checked", false);

    if (PrintParkedReceipt === true || PrintParkedReceipt === 'True')
        $("#checkboxPrintParkedReceipt").prop("checked", true);
    else
        $("#checkboxPrintParkedReceipt").prop("checked", false);

    if (ManualDiscount === true || ManualDiscount === 'True')
        $("#checkboxManualDiscount").prop("checked", true);
    else
        $("#checkboxManualDiscount").prop("checked", false);


    jQuery('#inputMaxManualDiscount').val(MaxManualDiscount);
    jQuery('#inputMinManualDiscount').val(MinManualDiscount);


    if (ManualTotalDiscount === true || ManualTotalDiscount === 'True')
        $("#checkboxManualTotalDiscount").prop("checked", true);
    else
        $("#checkboxManualTotalDiscount").prop("checked", false);


    jQuery('#inputMaxManualTotalDiscount').val(MaxManualTotalDiscount);
    jQuery('#inputMinManualTotalDiscount').val(MinManualTotalDiscount);

    if (Qty === true || Qty === 'True')
        $("#checkboxQty").prop("checked", true);
    else
        $("#checkboxQty").prop("checked", false);

    if (DefineCustomer === true || DefineCustomer === 'True')
        $("#checkboxDefineCustomer").prop("checked", true);
    else
        $("#checkboxDefineCustomer").prop("checked", false);

    if (RePrintReceipt === true || RePrintReceipt === 'True')
        $("#checkboxRePrintReceipt").prop("checked", true);
    else
        $("#checkboxRePrintReceipt").prop("checked", false);

    if (DeleteReceipt === true || DeleteReceipt === 'True')
        $("#checkboxDeleteReceipt").prop("checked", true);
    else
        $("#checkboxDeleteReceipt").prop("checked", false);

    if (OpenDrawer === true || OpenDrawer === 'True')
        $("#checkboxOpenDrawer").prop("checked", true);
    else
        $("#checkboxOpenDrawer").prop("checked", false);

    if (ItemError === true || ItemError === 'True')
        $("#checkboxItemError").prop("checked", true);
    else
        $("#checkboxItemError").prop("checked", false);

    if (AvoidWarehouseBalance === true || AvoidWarehouseBalance === 'True')
        $("#checkboxAvoidWarehouseBalance").prop("checked", true);
    else
        $("#checkboxAvoidWarehouseBalance").prop("checked", false);

    if (ShowWarehouseBalance === true || ShowWarehouseBalance === 'True')
        $("#checkboxShowWarehouseBalance").prop("checked", true);
    else
        $("#checkboxShowWarehouseBalance").prop("checked", false);

    if (ItemAdvancedSearch === true || ItemAdvancedSearch === 'True')
        $("#checkboxItemAdvancedSearch").prop("checked", true);
    else
        $("#checkboxItemAdvancedSearch").prop("checked", false);

    if (SalePrivilege === true || SalePrivilege === 'True')
        $("#checkboxSalePrivilege").prop("checked", true);
    else
        $("#checkboxSalePrivilege").prop("checked", false);

    if (ReturnPrivilege === true || ReturnPrivilege === 'True')
        $("#checkboxReturnPrivilege").prop("checked", true);
    else
        $("#checkboxReturnPrivilege").prop("checked", false);

    if (ExchangePrivilege === true || ExchangePrivilege === 'True')
        $("#checkboxExchangePrivilege").prop("checked", true);
    else
        $("#checkboxExchangePrivilege").prop("checked", false);

    jQuery('#inputUserName').val(Username);




    //trackingtab
    jQuery('#labeliQID').text(iQID);
    jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

}

//insert
function saveCashier() {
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


    argument.push(''); // 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //1

    let Name = jQuery('#inputName').val();
    argument.push(Name);//3

    let Nickname = jQuery('#inputNickname').val();
    argument.push(Nickname); //4

    let Birthdate = jQuery('#inputBirthdate').val();
    argument.push(Birthdate); //5


    let ShowPriceTier = '';
    if ($("#checkboxShowPriceTier").is(':checked'))
        ShowPriceTier = true;
    else
        ShowPriceTier = false;
    argument.push(ShowPriceTier);//10

    let ChangePriceTierID = '';
    if ($("#checkboxChangePriceTierID").is(':checked'))
        ChangePriceTierID = true;
    else
        ChangePriceTierID = false;
    argument.push(ChangePriceTierID);//11


    let CreditCard = '';
    if ($("#checkboxCreditCard").is(':checked'))
        CreditCard = true;
    else
        CreditCard = false;
    argument.push(CreditCard); //13



    let Cheque = '';
    if ($("#checkboxCheque").is(':checked'))
        Cheque = true;
    else
        Cheque = false;
    argument.push(Cheque);//14

    let Coupon = '';
    if ($("#checkboxCoupon").is(':checked'))
        Coupon = true;
    else
        Coupon = false;
    argument.push(Coupon);//15


    let Voucher = '';
    if ($("#checkboxVoucher").is(':checked'))
        Voucher = true;
    else
        Voucher = false;
    argument.push(Voucher);//10


    let ParkReceipt = '';
    if ($("#checkboxParkReceipt").is(':checked'))
        ParkReceipt = true;
    else
        ParkReceipt = false;
    argument.push(ParkReceipt);//11


    let PrintParkedReceipt = '';
    if ($("#checkboxPrintParkedReceipt").is(':checked'))
        PrintParkedReceipt = true;
    else
        PrintParkedReceipt = false;
    argument.push(PrintParkedReceipt);//12



    let ManualDiscount = '';
    if ($("#checkboxManualDiscount").is(':checked'))
        ManualDiscount = true;
    else
        ManualDiscount = false;
    argument.push(ManualDiscount);//19


    let MaxManualDiscount = jQuery('#inputMaxManualDiscount').val();
    argument.push(MaxManualDiscount); //20

    let MinManualDiscount = jQuery('#inputMinManualDiscount').val();
    argument.push(MinManualDiscount); //21

    let ManualTotalDiscount = '';
    if ($("#checkboxManualTotalDiscount").is(':checked'))
        ManualTotalDiscount = true;
    else
        ManualTotalDiscount = false;
    argument.push(ManualTotalDiscount);//22


    let MaxManualTotalDiscount = jQuery('#inputMaxManualTotalDiscount').val();
    argument.push(MaxManualTotalDiscount); //23

    let MinManualTotalDiscount = jQuery('#inputMinManualTotalDiscount').val();
    argument.push(MinManualTotalDiscount); //24

    let Qty = '';
    if ($("#checkboxQty").is(':checked'))
        Qty = true;
    else
        Qty = false;
    argument.push(Qty);//29



    let DefineCustomer = '';
    if ($("#checkboxDefineCustomer").is(':checked'))
        DefineCustomer = true;
    else
        DefineCustomer = false;
    argument.push(DefineCustomer);//27




    let RePrintReceipt = '';
    if ($("#checkboxRePrintReceipt").is(':checked'))
        RePrintReceipt = true;
    else
        RePrintReceipt = false;
    argument.push(RePrintReceipt);//30


    let DeleteReceipt = '';
    if ($("#checkboxDeleteReceipt").is(':checked'))
        DeleteReceipt = true;
    else
        DeleteReceipt = false;
    argument.push(DeleteReceipt);//31


    let OpenDrawer = '';
    if ($("#checkboxOpenDrawer").is(':checked'))
        OpenDrawer = true;
    else
        OpenDrawer = false;
    argument.push(OpenDrawer);//32


    let ItemError = '';
    if ($("#checkboxItemError").is(':checked'))
        ItemError = true;
    else
        ItemError = false;
    argument.push(ItemError);//33


    let AvoidWarehouseBalance = '';
    if ($("#checkboxAvoidWarehouseBalance").is(':checked'))
        AvoidWarehouseBalance = true;
    else
        AvoidWarehouseBalance = false;
    argument.push(AvoidWarehouseBalance);//36


    let ShowWarehouseBalance = '';
    if ($("#checkboxShowWarehouseBalance").is(':checked'))
        ShowWarehouseBalance = true;
    else
        ShowWarehouseBalance = false;
    argument.push(ShowWarehouseBalance);//36


    let ItemAdvancedSearch = '';
    if ($("#checkboxItemAdvancedSearch").is(':checked'))
        ItemAdvancedSearch = true;
    else
        ItemAdvancedSearch = false;
    argument.push(ItemAdvancedSearch);//37


    let SalePrivilege = '';
    if ($("#checkboxSalePrivilege").is(':checked'))
        SalePrivilege = true;
    else
        SalePrivilege = false;
    argument.push(SalePrivilege);//38


    let ReturnPrivilege = '';
    if ($("#checkboxReturnPrivilege").is(':checked'))
        ReturnPrivilege = true;
    else
        ReturnPrivilege = false;
    argument.push(ReturnPrivilege);//39


    let ExchangePrivilege = '';
    if ($("#checkboxExchangePrivilege").is(':checked'))
        ExchangePrivilege = true;
    else
        ExchangePrivilege = false;
    argument.push(ExchangePrivilege);//40


    let UserName = jQuery('#inputUserName').val();
    argument.push(UserName); //46




    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Cashiers.asmx/iPos_Cashiers_Sp_Ins";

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
                ShowNewCashier(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCashier", "before");
            }
        }
    );
}
function ShowNewCashier(result) {
    var rows = JSON.parse(result); 

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCashiers", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyCashiers').prepend(newrowdetails);

}

//update
function Cashier_update() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = jQuery('#inputhiddeniQID').val();

    var argument = [];

    argument.push(iQID); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //1

    let Name = jQuery('#inputName').val();
    argument.push(Name);//3

    let Nickname = jQuery('#inputNickname').val();
    argument.push(Nickname); //4

    let Birthdate = jQuery('#inputBirthdate').val();
    argument.push(Birthdate); //5


    let ShowPriceTier = '';
    if ($("#checkboxShowPriceTier").is(':checked'))
        ShowPriceTier = true;
    else
        ShowPriceTier = false;
    argument.push(ShowPriceTier);//10

    let ChangePriceTierID = '';
    if ($("#checkboxChangePriceTierID").is(':checked'))
        ChangePriceTierID = true;
    else
        ChangePriceTierID = false;
    argument.push(ChangePriceTierID);//11


    let CreditCard = '';
    if ($("#checkboxCreditCard").is(':checked'))
        CreditCard = true;
    else
        CreditCard = false;
    argument.push(CreditCard); //13



    let Cheque = '';
    if ($("#checkboxCheque").is(':checked'))
        Cheque = true;
    else
        Cheque = false;
    argument.push(Cheque);//14

    let Coupon = '';
    if ($("#checkboxCoupon").is(':checked'))
        Coupon = true;
    else
        Coupon = false;
    argument.push(Coupon);//15


    let Voucher = '';
    if ($("#checkboxVoucher").is(':checked'))
        Voucher = true;
    else
        Voucher = false;
    argument.push(Voucher);//10


    let ParkReceipt = '';
    if ($("#checkboxParkReceipt").is(':checked'))
        ParkReceipt = true;
    else
        ParkReceipt = false;
    argument.push(ParkReceipt);//11


    let PrintParkedReceipt = '';
    if ($("#checkboxPrintParkedReceipt").is(':checked'))
        PrintParkedReceipt = true;
    else
        PrintParkedReceipt = false;
    argument.push(PrintParkedReceipt);//12



    let ManualDiscount = '';
    if ($("#checkboxManualDiscount").is(':checked'))
        ManualDiscount = true;
    else
        ManualDiscount = false;
    argument.push(ManualDiscount);//19


    let MaxManualDiscount = jQuery('#inputMaxManualDiscount').val();
    argument.push(MaxManualDiscount); //20

    let MinManualDiscount = jQuery('#inputMinManualDiscount').val();
    argument.push(MinManualDiscount); //21

    let ManualTotalDiscount = '';
    if ($("#checkboxManualTotalDiscount").is(':checked'))
        ManualTotalDiscount = true;
    else
        ManualTotalDiscount = false;
    argument.push(ManualTotalDiscount);//22


    let MaxManualTotalDiscount = jQuery('#inputMaxManualTotalDiscount').val();
    argument.push(MaxManualTotalDiscount); //23

    let MinManualTotalDiscount = jQuery('#inputMinManualTotalDiscount').val();
    argument.push(MinManualTotalDiscount); //24

    let Qty = '';
    if ($("#checkboxQty").is(':checked'))
        Qty = true;
    else
        Qty = false;
    argument.push(Qty);//29



    let DefineCustomer = '';
    if ($("#checkboxDefineCustomer").is(':checked'))
        DefineCustomer = true;
    else
        DefineCustomer = false;
    argument.push(DefineCustomer);//27




    let RePrintReceipt = '';
    if ($("#checkboxRePrintReceipt").is(':checked'))
        RePrintReceipt = true;
    else
        RePrintReceipt = false;
    argument.push(RePrintReceipt);//30


    let DeleteReceipt = '';
    if ($("#checkboxDeleteReceipt").is(':checked'))
        DeleteReceipt = true;
    else
        DeleteReceipt = false;
    argument.push(DeleteReceipt);//31


    let OpenDrawer = '';
    if ($("#checkboxOpenDrawer").is(':checked'))
        OpenDrawer = true;
    else
        OpenDrawer = false;
    argument.push(OpenDrawer);//32


    let ItemError = '';
    if ($("#checkboxItemError").is(':checked'))
        ItemError = true;
    else
        ItemError = false;
    argument.push(ItemError);//33


    let AvoidWarehouseBalance = '';
    if ($("#checkboxAvoidWarehouseBalance").is(':checked'))
        AvoidWarehouseBalance = true;
    else
        AvoidWarehouseBalance = false;
    argument.push(AvoidWarehouseBalance);//36


    let ShowWarehouseBalance = '';
    if ($("#checkboxShowWarehouseBalance").is(':checked'))
        ShowWarehouseBalance = true;
    else
        ShowWarehouseBalance = false;
    argument.push(ShowWarehouseBalance);//36


    let ItemAdvancedSearch = '';
    if ($("#checkboxItemAdvancedSearch").is(':checked'))
        ItemAdvancedSearch = true;
    else
        ItemAdvancedSearch = false;
    argument.push(ItemAdvancedSearch);//37


    let SalePrivilege = '';
    if ($("#checkboxSalePrivilege").is(':checked'))
        SalePrivilege = true;
    else
        SalePrivilege = false;
    argument.push(SalePrivilege);//38


    let ReturnPrivilege = '';
    if ($("#checkboxReturnPrivilege").is(':checked'))
        ReturnPrivilege = true;
    else
        ReturnPrivilege = false;
    argument.push(ReturnPrivilege);//39


    let ExchangePrivilege = '';
    if ($("#checkboxExchangePrivilege").is(':checked'))
        ExchangePrivilege = true;
    else
        ExchangePrivilege = false;
    argument.push(ExchangePrivilege);//40


    let UserName = jQuery('#inputUserName').val();
    argument.push(UserName); //46



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Cashiers.asmx/iPos_Cashiers_Sp_Upd";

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
                Cashier_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCashier", "before");
            }
        }
    );

}

//delete
function Cashier_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Cashier_Delete_confirm() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    let iQID = $('#inputhiddeniQID').val();
    var argument = [];

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Pos/Cashiers.asmx/iPos_Cashiers_Sp_Del";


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
                Cashier_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function cleardata() {
    //basictab    
    jQuery('#inputhiddeniQID').val('');

    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputNickname').val('');
    jQuery('#inputBirthdate').val('');
    $("#checkboxShowPriceTier").prop("checked", false);
    $("#checkboxChangePriceTierID").prop("checked", false);
    $("#checkboxCreditCard").prop("checked", false);
    $("#checkboxCheque").prop("checked", false);
    $("#checkboxCoupon").prop("checked", false);
    $("#checkboxVoucher").prop("checked", false);
    $("#checkboxParkReceipt").prop("checked", false);
    $("#checkboxPrintParkedReceipt").prop("checked", false);
    $("#checkboxManualDiscount").prop("checked", false);

    $("#checkboxManualTotalDiscount").prop("checked", false);

    $("#checkboxQty").prop("checked", false);
    $("#checkboxDefineCustomer").prop("checked", false);
    $("#checkboxRePrintReceipt").prop("checked", false);
    $("#checkboxDeleteReceipt").prop("checked", false);
    $("#checkboxOpenDrawer").prop("checked", false);
    $("#checkboxItemError").prop("checked", false);
    $("#checkboxAvoidWarehouseBalance").prop("checked", false);
    $("#checkboxShowWarehouseBalance").prop("checked", false);
    $("#checkboxItemAdvancedSearch").prop("checked", false);
    $("#checkboxSalePrivilege").prop("checked", false);
    $("#checkboxReturnPrivilege").prop("checked", false);
    $("#checkboxExchangePrivilege").prop("checked", false);
    jQuery('#inputUserName').val('');


    //trackingtab
    jQuery('#labeliQID').text('');
    jQuery('#labeliAccountQID').text('');
    jQuery('#labeliEntry').text('');
    jQuery('#labeliEntryTime').text('');
    jQuery('#labeliEntrySystem').text('');
    jQuery('#labeliEntryDevice').text('');
    jQuery('#labeliModify').text('');
    jQuery('#labeliModifyTime').text('');
    jQuery('#labeliModifySystem').text('');
    jQuery('#labeliModifyDevice').text('');
}

//init
function InitCashier() {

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
                Cashier_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewCashiers() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    let IsPerson = $('#checkboxIsPerson').val();
    if (IsPerson === 'on' || IsPerson === 'ON') {
        $('#selectStoreQID').prop('disabled', false);
    }
    else
    {
        $('#selectStoreQID').prop('disabled', true);
    }
    


}

