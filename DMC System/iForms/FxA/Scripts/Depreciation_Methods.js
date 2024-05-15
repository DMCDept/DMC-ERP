jQuery(window).ready(
    function () {
        InitDepreciation_Methods();
    }
);

//Qry
function Depreciation_Methods_Qry() {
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

    

    argument.push('');// iQID
    argument.push('');// CurrencyQID
    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Depreciation_Methods.asmx/iFxA_Depreciation_Methods_Sp_Qry";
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
                ShowDepreciation_Methods(response.d);
                ShowDepreciation_MethodsResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalytical", "before");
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
    
    argument.push('');// iQID
    argument.push('');// CurrencyQID
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Depreciation_Methods.asmx/iFxA_Depreciation_Methods_Sp_Qry";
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
                ShowDepreciation_Methods(response.d);
                ShowDepreciation_MethodsResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalytical", "before");
            }
        });


}

function ShowDepreciation_Methods(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyDepreciation_Methods').html('');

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
        var Description = row["Description"];
        var Method = row["Method"];
        var Value = row["Value"];
      /*  var Description = row["Description"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];
        var IsActive = row["IsActive"];
        var GenerateUID = row["GenerateUID"];*/
        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Method + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Value + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Description + '</td>';

/*        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CurrencyQIDField">' + CurrencyQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsActiveField">' + IsActive + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-GenerateUIDField">' + GenerateUID + '</td>';*/
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Depreciation_Methods_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Depreciation_Methods_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyDepreciation_Methods').append(rowdetails);

}
function ShowDepreciation_MethodsResults(result) {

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
    if (faltyValue(jQuery('#inputhiddeniQID').val())) {
        saveDepreciation_Methods();
    }
    else {
        Depreciation_Methods_update();
    }
}

//view
function Depreciation_Methods_View(event,iQID ) {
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


    argument.push(iQID);// iQID
    argument.push('');// CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Depreciation_Methods.asmx/iFxA_Depreciation_Methods_Sp_Qry";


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
                    ViewDepreciation_Methods(response.d);
                }
                if (event === 'DeleteCick') {
                    Depreciation_Methods_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        });


}
function ViewDepreciation_Methods(result) {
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
    let Description = row["Description"];
    let Method = row["Method"];
    let DatePart = row["DatePart"];
    let Times = row["Times"];
    let CurrencyQID = row["CurrencyQID"];
    let Value = row["Value"];
    let LocalValue = row["LocalValue"];
    let Depreciated = row["Depreciated"];
    let FirstDate = row["FirstDate"];
    let ProrataTemporis = row["ProrataTemporis"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let iAccountQID_Name = row["iAccountQID_Name"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];

    
    $('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputMethod').val(Method);
    jQuery('#inputDatePart').val(DatePart);
    jQuery('#inputTimes').val(Times);
    jQuery('#inputValue').val(Value);
    jQuery('#inputLocalValue').val(LocalValue);
    jQuery('#inputDepreciated').val(Depreciated);
    jQuery('#inputFirstDate').val(FirstDate);
    jQuery('#inputDescription').val(Description);



    if (isTruth(ProrataTemporis))
        $("#checkboxProrataTemporis").prop("checked", true);
    else
        $("#checkboxProrataTemporis").prop("checked", false);

  


    let Currencyoption = '<option id="optgroupSelectedCurrencyoptions" value="' + CurrencyQID + '"  disapled>' + CurrencyQID_Name + '</option>\n';
    jQuery('#SelectCurrency').append(Countryoption);
    jQuery('#SelectCurrency').val(CurrencyQID);
    $("#SelectCurrency").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    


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
function saveDepreciation_Methods() {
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

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let Method = jQuery('#inputMethod').val();
    argument.push(Method); //Method

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let Times = jQuery('#inputTimes').val();
    argument.push(Times); //Times

    let CurrencyQID = jQuery('#SelectCurrency').val();
    argument.push(CurrencyQID); //CurrencyQID

    let Value = jQuery('#inputValue').val();
    argument.push(Value); //Value

    let LocalValue = jQuery('#inputLocalValue').val();
    argument.push(LocalValue); //LocalValue

    let Depreciated = jQuery('#inputDepreciated').val();
    argument.push(Depreciated); //Depreciated

    let FirstDate = jQuery('#inputFirstDate').val();
    argument.push(FirstDate); //FirstDate

    

    let ProrataTemporis = '';
    if ($("#checkboxProrataTemporis").is(':checked'))
        ProrataTemporis = true;
    else
        ProrataTemporis = false;
    argument.push(ProrataTemporis);

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Depreciation_Methods.asmx/iFxA_Depreciation_Methods_Sp_Ins";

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
                ShowNewDepreciation_Methods(response.d);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divDepreciationMethods", "before");

                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divDepreciationMethods", "before");
            }
        }
    );
}
function ShowNewDepreciation_Methods(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divDepreciationMethods", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];
        var Method = row["Method"];
        var Value = row["Value"];
        
        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Method + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Value + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Description + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Depreciation_Methods_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Depreciation_Methods_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';

        rownumber++;
        newrowdetails += '</tr>';
    }
    $('#tbodyDepreciation_Methods').append(newrowdetails);

}

//update
function Depreciation_Methods_update() {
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

    let iQID = jQuery('#inputhiddeniQID').val();
    argument.push(iQID); //iQID 0
    argument.push(iQID); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let Method = jQuery('#inputMethod').val();
    argument.push(Method); //Method

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let Times = jQuery('#inputTimes').val();
    argument.push(Times); //Times

    let CurrencyQID = jQuery('#SelectCurrency').val();
    argument.push(CurrencyQID); //CurrencyQID

    let Value = jQuery('#inputValue').val();
    argument.push(Value); //Value

    let LocalValue = jQuery('#inputLocalValue').val();
    argument.push(LocalValue); //LocalValue

    let Depreciated = jQuery('#inputDepreciated').val();
    argument.push(Depreciated); //Depreciated

    let FirstDate = jQuery('#inputFirstDate').val();
    argument.push(FirstDate); //FirstDate


    let ProrataTemporis = '';
    if ($("#checkboxProrataTemporis").is(':checked'))
        ProrataTemporis = true;
    else
        ProrataTemporis = false;
    argument.push(ProrataTemporis);


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Depreciation_Methods.asmx/iFxA_Depreciation_Methods_Sp_Upd";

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
                Depreciation_Methods_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divDepreciationMethods", "before");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        }
    );

}

//delete
function Depreciation_Methods_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Depreciation_Methods_Delete_confirm() {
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

    

    let iQID = $('#inputhiddeniQID').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/FxA/Depreciation_Methods.asmx/iFxA_Depreciation_Methods_Sp_Del";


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
                Depreciation_Methods_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divDepreciationMethods", "before");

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
    jQuery('#inputMethod').val('');
    jQuery('#inputDatePart').val('');
    jQuery('#inputTimes').val('');
    jQuery('#inputValue').val('');
    jQuery('#inputLocalValue').val('');
    jQuery('#inputDepreciated').val('');
    jQuery('#inputFirstDate').val('');
    $("#checkboxProrataTemporis").prop("checked", false);

    jQuery('#SelectCurrency').val('');
    $("#SelectCurrency").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedCurrencyoptions").remove();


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
function InitDepreciation_Methods() {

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
                Depreciation_Methods_Qry();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewDepreciation_Methods() {
    $('#FormLbl').text('Insert & Update');
    //jQuery('#inputhiddenChart').val($('#selectChartQID').val());
    //selectCurrencyCommands();
    cleardata();    
}


function selectCurrencyCommands(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    if (argu !== 'Load') { return; }
    $('#loadCurrency').removeClass(["d-none"]);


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
    var srv = "/iServices/Core/Bas/Currencies.asmx/iBas_Currencies_Sp_Qry";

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
                $('#loadCurrency').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCountry", "after");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectObJECTQIDQry", "after");
        return;
    }

    let Currencyoption = '<optgroup id="optgroupCurrencyoptions" label="Contact List">\n';

    if (rows.iData.length === 0) {
        Currencyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        Currencyoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Currencyoption += '</optgroup>';
    jQuery('#SelectCurrency').append(Currencyoption);
}
