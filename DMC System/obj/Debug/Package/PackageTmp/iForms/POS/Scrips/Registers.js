jQuery(window).ready(
    function () {
        InitRegister();
    }
);

//Qry
function Register_Qry() {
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

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Registers.asmx/POS_Registers_Sp_Qry";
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
                ShowRegister(response.d);
                ShowRegisterResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRegister", "before");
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
    var srv = "/iServices/Core/Pos/Registers.asmx/POS_Registers_Sp_Qry";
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
                ShowRegister(response.d);
                ShowRegisterResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRegister", "before");
            }
        });


}

function ShowRegister(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyRegisters').html('');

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
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Register_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Register_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyRegisters').append(rowdetails);

}
function ShowRegisterResults(result) {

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
        saveRegister();
    }
    else {
        Register_update();
    }
}

//view
function Register_View(event, iQID) {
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
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//TypeQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Registers.asmx/POS_Registers_Sp_Qry";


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
                    ViewRegister(response.d);
                }
                if (event === 'DeleteCick') {
                    Register_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRegister", "before");
            }
        });


}
function ViewRegister(result) {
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
    let StoreQID = row["StoreQID"];
    let Name = row["Name"];
    let TelExtension = row["TelExtension"];
    let EMail1 = row["EMail1"];
    let EMail2 = row["EMail2"];
    let InTestingMode = row["InTestingMode"];
    let AutoPay = row["AutoPay"];
    let KeepTaxes = row["KeepTaxes"];
    let ShowPriceTier = row["ShowPriceTier"];
    let ChangePriceTierID = row["ChangePriceTierID"];
    let PriceTierQID = row["PriceTierQID"];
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
    let Rounding = row["Rounding"];
    let DefineCustomer = row["DefineCustomer"];
    let AllowNegativeBalance = row["AllowNegativeBalance"];
    let Qty = row["Qty"];
    let RePrintReceipt = row["RePrintReceipt"];
    let DeleteReceipt = row["DeleteReceipt"];
    let OpenDrawer = row["OpenDrawer"];
    let ItemError = row["ItemError"];
    let StopZeroItemPrice = row["StopZeroItemPrice"];
    let CheckWarehouseBalance = row["CheckWarehouseBalance"];
    let ShowWarehouseBalance = row["ShowWarehouseBalance"];
    let ItemAdvancedSearch = row["ItemAdvancedSearch"];
    let SalePrivilege = row["SalePrivilege"];
    let ReturnPrivilege = row["ReturnPrivilege"];
    let ExchangePrivilege = row["ExchangePrivilege"];
    let DefaultCustomerQID = row["DefaultCustomerQID"];
    let Shift1StartTime = row["Shift1StartTime"];
    let Shift1NumberOfHoures = row["Shift1NumberOfHoures"];
    let Shift2StartTime = row["Shift2StartTime"];
    let Shift2NumberOfHoures = row["Shift2NumberOfHoures"];
    let DeviceQID = row["DeviceQID"];
    let CurrencyQID = row["CurrencyQID"];
   
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    if (iQID !== '') {
        jQuery('#optgroupRegisterQIDoption').html('');
        jQuery('#optgroupRegisterQIDoption').append('<option value="' + iQID + '">' + Name + '</option>');
        $('#inputhiddeniQID').val(iQID);
    }
    //basictab    
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputShift1StartTime').val(Shift1StartTime);
    jQuery('#inputShift1NumberOfHoures').val(Shift1NumberOfHoures);
    jQuery('#inputShift2StartTime').val(Shift2StartTime);
    jQuery('#inputShift2NumberOfHoures').val(Shift2NumberOfHoures);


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
function saveRegister() {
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


    let StoreQID = jQuery('#selectStoreQID').val();
    argument.push(StoreQID); //2

    let Name = jQuery('#inputName').val();
    argument.push(Name);//3
    
    let TelExtension = jQuery('#inputTelExtension').val();
    argument.push(TelExtension); //4

    let EMail1 = jQuery('#inputEMail1').val();
    argument.push(EMail1); //5

    let tEMail2 = jQuery('#inputEMail2').val();
    argument.push(tEMail2); //6


    let InTestingMode = '';
    if ($("#checkboxInTestingMode").is(':checked'))
        InTestingMode = true;
    else
        InTestingMode = false;
    argument.push(InTestingMode);//7

    let AutoPay = '';
    if ($("#checkboxAutoPay").is(':checked'))
        AutoPay = true;
    else
        AutoPay = false;
    argument.push(AutoPay);//8

    let KeepTaxes = '';
    if ($("#checkboxKeepTaxes").is(':checked'))
        KeepTaxes = true;
    else
        KeepTaxes = false;
    argument.push(KeepTaxes);//9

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


    let PriceTierQID = jQuery('#selectPriceTierQID').val();
    argument.push(PriceTierQID); //12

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

    let Rounding = jQuery('#inputRounding').val();
    argument.push(Rounding); //25



    let DefineCustomer = '';
    if ($("#checkboxDefineCustomer").is(':checked'))
        DefineCustomer = true;
    else
        DefineCustomer = false;
    argument.push(DefineCustomer);//27

    
    let AllowNegativeBalance = '';
    if ($("#checkboxAllowNegativeBalance").is(':checked'))
        AllowNegativeBalance = true;
    else
        AllowNegativeBalance = false;
    argument.push(AllowNegativeBalance);//28
      
    let Qty = '';
    if ($("#checkboxQty").is(':checked'))
        Qty = true;
    else
        Qty = false;
    argument.push(Qty);//29

          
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

          
    let StopZeroItemPrice = '';
    if ($("#checkboxStopZeroItemPrice").is(':checked'))
        StopZeroItemPrice = true;
    else
        StopZeroItemPrice = false;
    argument.push(StopZeroItemPrice);//34

          
    let CheckWarehouseBalance = '';
    if ($("#checkboxCheckWarehouseBalance").is(':checked'))
        CheckWarehouseBalance = true;
    else
        CheckWarehouseBalance = false;
    argument.push(CheckWarehouseBalance);//35

          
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

    let DefaultCustomerQID = jQuery('#selectDefaultCustomerQID').val();
    argument.push(DefaultCustomerQID); //26
 
    let Shift1StartTime = jQuery('#inputShift1StartTime').val();
    argument.push(Shift1StartTime); //41

    let Shift1NumberOfHoures = jQuery('#inputShift1NumberOfHoures').val();
    argument.push(Shift1NumberOfHoures); //42

    let Shift2StartTime = jQuery('#inputShift2StartTime').val();
    argument.push(Shift2StartTime); //43

    let Shift2NumberOfHoures = jQuery('#inputShift2NumberOfHoures').val();
    argument.push(Shift2NumberOfHoures); //44

    let DeviceQID = jQuery('#selectDeviceQID').val();
    argument.push(DeviceQID); //45

    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //46



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Registers.asmx/iPos_Registers_Sp_Ins";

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
                ShowNewRegister(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRegister", "before");
            }
        }
    );
}
function ShowNewRegister(result) {
    var rows = JSON.parse(result); 

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divRegisters", "before");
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

    $('#tbodyRegisters').prepend(newrowdetails);

}

//update
function Register_update() {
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


    let StoreQID = jQuery('#selectStoreQID').val();
    argument.push(StoreQID); //2

    let Name = jQuery('#inputName').val();
    argument.push(Name);//3

    let TelExtension = jQuery('#inputTelExtension').val();
    argument.push(TelExtension); //4

    let EMail1 = jQuery('#inputEMail1').val();
    argument.push(EMail1); //5

    let tEMail2 = jQuery('#inputEMail2').val();
    argument.push(tEMail2); //6


    let InTestingMode = '';
    if ($("#checkboxInTestingMode").is(':checked'))
        InTestingMode = true;
    else
        InTestingMode = false;
    argument.push(InTestingMode);//7

    let AutoPay = '';
    if ($("#checkboxAutoPay").is(':checked'))
        AutoPay = true;
    else
        AutoPay = false;
    argument.push(AutoPay);//8

    let KeepTaxes = '';
    if ($("#checkboxKeepTaxes").is(':checked'))
        KeepTaxes = true;
    else
        KeepTaxes = false;
    argument.push(KeepTaxes);//9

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


    let PriceTierQID = jQuery('#selectPriceTierQID').val();
    argument.push(PriceTierQID); //12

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

    let Rounding = jQuery('#inputRounding').val();
    argument.push(Rounding); //25



    let DefineCustomer = '';
    if ($("#checkboxDefineCustomer").is(':checked'))
        DefineCustomer = true;
    else
        DefineCustomer = false;
    argument.push(DefineCustomer);//27


    let AllowNegativeBalance = '';
    if ($("#checkboxAllowNegativeBalance").is(':checked'))
        AllowNegativeBalance = true;
    else
        AllowNegativeBalance = false;
    argument.push(AllowNegativeBalance);//28

    let Qty = '';
    if ($("#checkboxQty").is(':checked'))
        Qty = true;
    else
        Qty = false;
    argument.push(Qty);//29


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


    let StopZeroItemPrice = '';
    if ($("#checkboxStopZeroItemPrice").is(':checked'))
        StopZeroItemPrice = true;
    else
        StopZeroItemPrice = false;
    argument.push(StopZeroItemPrice);//34


    let CheckWarehouseBalance = '';
    if ($("#checkboxCheckWarehouseBalance").is(':checked'))
        CheckWarehouseBalance = true;
    else
        CheckWarehouseBalance = false;
    argument.push(CheckWarehouseBalance);//35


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

    let DefaultCustomerQID = jQuery('#selectDefaultCustomerQID').val();
    argument.push(DefaultCustomerQID); //26

    let Shift1StartTime = jQuery('#inputShift1StartTime').val();
    argument.push(Shift1StartTime); //41

    let Shift1NumberOfHoures = jQuery('#inputShift1NumberOfHoures').val();
    argument.push(Shift1NumberOfHoures); //42

    let Shift2StartTime = jQuery('#inputShift2StartTime').val();
    argument.push(Shift2StartTime); //43

    let Shift2NumberOfHoures = jQuery('#inputShift2NumberOfHoures').val();
    argument.push(Shift2NumberOfHoures); //44

    let DeviceQID = jQuery('#selectDeviceQID').val();
    argument.push(DeviceQID); //45

    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //46



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Registers.asmx/iPos_Registers_Sp_Upd";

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
                Register_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divRegister", "before");
            }
        }
    );

}

//delete
function Register_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Register_Delete_confirm() {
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

    var srv = "/iServices/Core/Pos/Registers.asmx/iPos_Registers_Sp_Del";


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
                Register_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#selectAccountantQID').val('');
    jQuery('#selectCurrencyQID').val('');
    $("#checkboxIsActive").prop("checked", false);
    jQuery('#inputLevels').val('');
    jQuery('#inputSettings').val('');
    jQuery('#inputValidator').val('');




    $("#checkboxGenerateUID").prop("checked", false);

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
function InitRegister() {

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
                Register_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewRegisters() {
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

function selectAccountantCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountantQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAccountantQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//ContactQID
    argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";
    //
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
                initAccountantCommands(response.d);
                $("#loadAccountantQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAccountantQID", "after");
            }
        });


}

function initAccountantCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAccountantQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAccountantQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAccountantQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAccountantQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AccountantQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactQID_Name = row["ContactQID_Name"];
        AccountantQIDoption += '<option value="' + iQID + '">' + ContactQID_Name + '</option>\n';
    }
    jQuery('#optgroupAccountantQIDoption').append(AccountantQIDoption);
    $("#selectAccountantQID").val('');
}

function selectCurrencyCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCurrencyQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadCurrencyQID").addClass(["d-none"]);
        return;
    }

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";
    //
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
                initCurrencyCommands(response.d);
                $("#loadCurrencyQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCurrencyQID", "after");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCurrencyQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCurrencyQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupCurrencyQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let CurrencyQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        CurrencyQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupCurrencyQIDoption').append(CurrencyQIDoption);
    $("#selectCurrencyQID").val('');
}
