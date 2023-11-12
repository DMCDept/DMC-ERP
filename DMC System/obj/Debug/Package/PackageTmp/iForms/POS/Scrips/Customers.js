jQuery(window).ready(
    function () {
        InitCustomer();
    }
);

//Qry
function Customer_Qry() {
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

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Customers.asmx/POS_Customers_Sp_Qry";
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
                ShowCustomer(response.d);
                ShowCustomerResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCustomer", "before");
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
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Customers.asmx/POS_Customers_Sp_Qry";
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
                ShowCustomer(response.d);
                ShowCustomerResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCustomer", "before");
            }
        });


}

function ShowCustomer(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyCustomers').html('');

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
        var IsBlackList = row["IsBlackList"];


        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsBlackListField">' + IsBlackList + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Customer_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Customer_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyCustomers').append(rowdetails);

}
function ShowCustomerResults(result) {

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
        saveCustomer();
    }
    else {
        Customer_update();
    }
}

//view
function Customer_View(event, iQID) {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Customers.asmx/POS_Customers_Sp_Qry";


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
                    ViewCustomer(response.d);
                }
                if (event === 'DeleteCick') {
                    Customer_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCustomer", "before");
            }
        });


}
function ViewCustomer(result) {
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
    let Title = row["Title"];
    let Name = row["Name"];
    let Nickname = row["Nickname"];
    let IsPerson = row["IsPerson"];
    let Birthdate = row["Birthdate"];
    let StoreQID = row["StoreQID"];
    let Address = row["Address"];
    let ZipCode = row["ZipCode"];
    let Area = row["Area"];
    let City = row["City"];
    let Country = row["Country"];
    let Mob1 = row["Mob1"];
    let Mob2 = row["Mob2"];
    let Tel1 = row["Tel1"];
    let Tel2 = row["Tel2"];
    let Fax1 = row["Fax1"];
    let Fax2 = row["Fax2"];
    let EMail = row["EMail"];
    let IsBlackList = row["IsBlackList"];
    let StartDate = row["StartDate"];
    let CreditSaleLimit = row["CreditSaleLimit"];
    let AllowReturn = row["AllowReturn"];
    let AllowCreditCard = row["AllowCreditCard"];
    let AllowCheck = row["AllowCheck"];
    let PriceTierQID = row["PriceTierQID"];
    let IsTaxFree = row["IsTaxFree"];
    let TaxQID = row["TaxQID"];
    let UserName = row["UserName"];
    let DiscountPercent = row["DiscountPercent"];
    let PaymentMethod = row["PaymentMethod"];
    let Notes = row["Notes"];
    let TaxRegistration = row["TaxRegistration"];
    let CommercialRegistration = row["CommercialRegistration"];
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
        jQuery('#optgroupCustomerQIDoption').html('');
        jQuery('#optgroupCustomerQIDoption').append('<option value="' + iQID + '">' + Name + '</option>');
        $('#inputhiddeniQID').val(iQID);
    }
    //basictab    
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputUName').val(Name);
    jQuery('#inputDiscountPercent').val(DiscountPercent);

    if (IsBlackList === true || IsBlackList === 'True')
        $("#checkboxIsBlackList").prop("checked", true);
    else
        $("#checkboxIsBlackList").prop("checked", false);

    if (AllowReturn === true || AllowReturn === 'True')
        $("#checkboxAllowReturn").prop("checked", true);
    else
        $("#checkboxAllowReturn").prop("checked", false);

    if (AllowCreditCard === true || AllowCreditCard === 'True')
        $("#checkboxAllowCreditCard").prop("checked", true);
    else
        $("#checkboxAllowCreditCard").prop("checked", false);

    if (IsBlackList === true || IsBlackList === 'True')
        $("#checkboxIsBlackList").prop("checked", true);
    else
        $("#checkboxIsBlackList").prop("checked", false);

   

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
function saveCustomer() {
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


    argument.push(''); //iQID

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID


    let Title = jQuery('#inputTitle').val();
    argument.push(Title); 

    let Name = jQuery('#inputUName').val();
    argument.push(Name);
    
    let NickName = jQuery('#inputNickName').val();
    argument.push(NickName); //Name

    let IsPerson = '';
    if ($("#checkboxIsPerson").is(':checked'))
        IsPerson = true;
    else
        IsPerson = false;
    argument.push(IsPerson);

    let BirthDate = jQuery('#inputBirthDate').val();
    argument.push(BirthDate); //Name


    let StoreQID = jQuery('#selectStoreQID').val();
    argument.push(StoreQID); //Name

    let Address = jQuery('#inputAddress').val();
    argument.push(Address); //Name

    let ZipCode = jQuery('#inputZipCode').val();
    argument.push(ZipCode); //Name

    let Area = jQuery('#inputArea').val();
    argument.push(Area); //Name

    let City = jQuery('#inputCity').val();
    argument.push(City); //Name

    let Country = jQuery('#inputCountry').val();
    argument.push(Country); //Name


    let Mob1 = jQuery('#inputMob1').val();
    argument.push(Mob1); //Name

    let Mob2 = jQuery('#inputMob2').val();
    argument.push(Mob2); //Name

    let Tel1 = jQuery('#inputTel1').val();
    argument.push(Tel1); //Name

    let Tel2 = jQuery('#inputTel2').val();
    argument.push(Tel2); //Name

    let Fax1 = jQuery('#inputFax1').val();
    argument.push(Fax1); //Name

    let Fax2 = jQuery('#inputFax2').val();
    argument.push(Fax2); //Name


    let EMail = jQuery('#inputEMail').val();
    argument.push(EMail); //Name

    let IsBlackList = '';
    if ($("#checkboxIsBlackList").is(':checked'))
        IsBlackList = true;
    else
        IsBlackList = false;
    argument.push(IsBlackList);

    let StartDate = jQuery('#inputStartDate').val();
    argument.push(StartDate); //Name

    let CreditSaleLimit = jQuery('#inputCreditSaleLimit').val();
    argument.push(CreditSaleLimit); //Name

    let AllowReturn = '';
    if ($("#checkboxAllowReturn").is(':checked'))
        AllowReturn = true;
    else
        AllowReturn = false;
    argument.push(AllowReturn);

    let AllowCreditCard = '';
    if ($("#checkboxAllowCreditCard").is(':checked'))
        AllowCreditCard = true;
    else
        AllowCreditCard = false;
    argument.push(AllowCreditCard);

    let AllowCheck = '';
    if ($("#checkboxAllowCheck").is(':checked'))
        AllowCheck = true;
    else
        AllowCheck = false;
    argument.push(AllowCheck);


    let PriceTierQID = jQuery('#selectPriceTierQID').val();
    argument.push(PriceTierQID); //Name

    let IsTaxFree = '';
    if ($("#checkboxIsTaxFree").is(':checked'))
        IsTaxFree = true;
    else
        IsTaxFree = false;
    argument.push(IsTaxFree);

    let TaxQID = jQuery('#selectTaxQID').val();
    argument.push(TaxQID); //Name

    let UserName = jQuery('#inputUserName').val();
    argument.push(UserName); //Name

    let DiscountPercent = jQuery('#inputDiscountPercent').val();
    argument.push(DiscountPercent); //Name

    let PaymentMethod = jQuery('#inputPaymentMethod').val();
    argument.push(PaymentMethod); //Name

    let Notes = jQuery('#inputNotes').val();
    argument.push(Notes); //Name

    let TaxRegistration = jQuery('#inputCommercialRegistration').val();
    argument.push(TaxRegistration); //Name

    let CommercialRegistration = jQuery('#inputCommercialRegistration').val();
    argument.push(CommercialRegistration); //Name

    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //date


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Customers.asmx/POS_Customers_Sp_Ins";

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
                ShowNewCustomer(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCustomer", "before");
            }
        }
    );
}
function ShowNewCustomer(result) {
    var rows = JSON.parse(result); 

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divCustomers", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var IsBlackList = row["IsBlackList"];
        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + IsBlackList + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyCustomers').prepend(newrowdetails);

}

//update
function Customer_update() {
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
    argument.push(iUID); //iUID


    let Title = jQuery('#inputTitle').val();
    argument.push(Title);

    let Name = jQuery('#inputUName').val();
    argument.push(Name);

    let NickName = jQuery('#inputNickName').val();
    argument.push(NickName); //Name

    let IsPerson = '';
    if ($("#checkboxIsPerson").is(':checked'))
        IsPerson = true;
    else
        IsPerson = false;
    argument.push(IsPerson);

    let BirthDate = jQuery('#inputBirthDate').val();
    argument.push(BirthDate); //Name


    let StoreQID = jQuery('#selectStoreQID').val();
    argument.push(StoreQID); //Name

    let Address = jQuery('#inputAddress').val();
    argument.push(Address); //Name

    let ZipCode = jQuery('#inputZipCode').val();
    argument.push(ZipCode); //Name

    let Area = jQuery('#inputArea').val();
    argument.push(Area); //Name

    let City = jQuery('#inputCity').val();
    argument.push(City); //Name

    let Country = jQuery('#inputCountry').val();
    argument.push(Country); //Name


    let Mob1 = jQuery('#inputMob1').val();
    argument.push(Mob1); //Name

    let Mob2 = jQuery('#inputMob2').val();
    argument.push(Mob2); //Name

    let Tel1 = jQuery('#inputTel1').val();
    argument.push(Tel1); //Name

    let Tel2 = jQuery('#inputTel2').val();
    argument.push(Tel2); //Name

    let Fax1 = jQuery('#inputFax1').val();
    argument.push(Fax1); //Name

    let Fax2 = jQuery('#inputFax2').val();
    argument.push(Fax2); //Name


    let EMail = jQuery('#inputEMail').val();
    argument.push(EMail); //Name

    let IsBlackList = '';
    if ($("#checkboxIsBlackList").is(':checked'))
        IsBlackList = true;
    else
        IsBlackList = false;
    argument.push(IsBlackList);

    let StartDate = jQuery('#inputStartDate').val();
    argument.push(StartDate); //Name

    let CreditSaleLimit = jQuery('#inputCreditSaleLimit').val();
    argument.push(CreditSaleLimit); //Name

    let AllowReturn = '';
    if ($("#checkboxAllowReturn").is(':checked'))
        AllowReturn = true;
    else
        AllowReturn = false;
    argument.push(AllowReturn);

    let AllowCreditCard = '';
    if ($("#checkboxAllowCreditCard").is(':checked'))
        AllowCreditCard = true;
    else
        AllowCreditCard = false;
    argument.push(AllowCreditCard);

    let AllowCheck = '';
    if ($("#checkboxAllowCheck").is(':checked'))
        AllowCheck = true;
    else
        AllowCheck = false;
    argument.push(AllowCheck);


    let PriceTierQID = jQuery('#selectPriceTierQID').val();
    argument.push(PriceTierQID); //Name

    let IsTaxFree = '';
    if ($("#checkboxIsTaxFree").is(':checked'))
        IsTaxFree = true;
    else
        IsTaxFree = false;
    argument.push(IsTaxFree);

    let TaxQID = jQuery('#selectTaxQID').val();
    argument.push(TaxQID); //Name

    let UserName = jQuery('#inputUserName').val();
    argument.push(UserName); //Name

    let DiscountPercent = jQuery('#inputDiscountPercent').val();
    argument.push(DiscountPercent); //Name

    let PaymentMethod = jQuery('#inputPaymentMethod').val();
    argument.push(PaymentMethod); //Name

    let Notes = jQuery('#inputNotes').val();
    argument.push(Notes); //Name

    let TaxRegistration = jQuery('#inputCommercialRegistration').val();
    argument.push(TaxRegistration); //Name

    let CommercialRegistration = jQuery('#inputCommercialRegistration').val();
    argument.push(CommercialRegistration); //Name

    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //date


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Pos/Customers.asmx/POS_Customers_Sp_Upd";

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
                Customer_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divCustomer", "before");
            }
        }
    );

}

//delete
function Customer_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Customer_Delete_confirm() {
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

    var srv = "/iServices/Core/Pos/Customers.asmx/POS_Customers_Sp_Del";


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
                Customer_Qry();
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
function InitCustomer() {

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
                Customer_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewCustomers() {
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
