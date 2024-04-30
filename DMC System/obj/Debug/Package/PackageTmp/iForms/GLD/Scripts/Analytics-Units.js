jQuery(window).ready(
    function () {
        InitAnalyticalUnit();

    }
);

//Qry
function AnalyticalUnit_Qry() {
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

    $('#inputhiddenChart').val($('#selectChartQID').val());
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//
    if (faltyValue(ChartQID))
        return;

    $('#inputhiddenAnalytical').val($('#inputhiddeniQID').val());
    let AnalyticalQID = $('#inputhiddenAnalytical').val();
    argument.push(AnalyticalQID);//
    if (faltyValue(AnalyticalQID))
        return;

    argument.push('');// iQID
    argument.push('');// ParentUnitQID
    argument.push('');// ClosingAccountQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchDetail').val();
    if (!faltyValue(Keyword))
        Keyword = `%${Keyword}`;
    argument.push(Keyword);//Keyword
    argument.push('Order By iUID');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";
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
                ShowAnalyticalUnit(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalytical", "before");
            }
        });


}
function clear_UQry() {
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
    
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//
    if (faltyValue(ChartQID))
        return;

    let AnalyticalQID = $('#inputhiddeniQID').val();
    argument.push(AnalyticalQID);//
    if (faltyValue(AnalyticalQID))
        return;

    argument.push('');// iQID
    argument.push('');// ParentUnitQID
    argument.push('');// ClosingAccountQID


    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";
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
                ShowAnalyticalUnit(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalytical", "before");
            }
        });
}

function ShowAnalyticalUnit(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyAnalyticalUnits').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row["ChartQID"];
        var AnalyticalQID = row["AnalyticalQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
      /*  var Description = row["Description"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];
        var IsActive = row["IsActive"];
        var GenerateUID = row["GenerateUID"];*/
        rowdetails += '<tr class="align-content-center" id="' + ChartQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + AnalyticalQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        /*rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CurrencyQIDField">' + CurrencyQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsActiveField">' + IsActive + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-GenerateUIDField">' + GenerateUID + '</td>';*/
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<button type="button" class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="AnalatycalUnit_View(' + "'ViewCick'" + ', this.name);"><i class="ti-pencil-alt"></i></button>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="AnalatycalUnit_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal1" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyAnalyticalUnits').append(rowdetails);

}

//isert or update 
function saveUOrUpdate() {
    if (faltyValue(jQuery('#inputhiddenUiQID').val())) {
        saveAnalyticalUnit();
    }
    else {
        AnalatycalUnit_update();
    }
}

//view
function AnalatycalUnit_View(event,iQID ) {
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


    argument.push('');//ChartQID
    argument.push('');//AnalaticalQID
    argument.push(iQID);//IQID
    argument.push('');// ParentUnitQID
    argument.push('');// ClosingAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";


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
                    ViewAnalatycalUnit(response.d);
                }
                if (event === 'DeleteCick') {
                    AnalatycalUnit_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        });


}
function ViewAnalatycalUnit(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let ChartQID = row["ChartQID"];
    let AnalyticalQID = row["AnalyticalQID"];
    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let ProjectID = row["ProjectID"];
    let ContractNumber = row["ContractNumber"];
    let ContractDate = row["ContractDate"];
    let StartDate = row["StartDate"];
    let CurrencyQID = row["CurrencyQID"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let Budget = row["Budget"];
    let LocalBudget = row["LocalBudget"];
    let Exchange = row["Exchange"];
    let ExchangeValue = row["ExchangeValue"];
    

    $('#inputhiddenChart').val(ChartQID);
    $('#inputhiddenAnalytical').val(AnalyticalQID);
    $('#inputhiddenUiQID').val(iQID);
    jQuery('#inputUiUID').val(iUID);
    jQuery('#inputUName').val(Name);
    jQuery('#inputUProjectID').val(ProjectID);
    jQuery('#inputUContractNumber').val(ContractNumber);
    jQuery('#inputUContractDate').val(ContractDate);
    jQuery('#inputUStartDate').val(StartDate);

    if (!faltyValue(CurrencyQID)) {
        jQuery('#optgroupCurrencyQIDoption').html('');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>');
        jQuery('#selectCurrencyQID').val(CurrencyQID);
    }

    jQuery('#inputUBudget').val(parseInt(Budget).toFixed(2));
    jQuery('#inputULocalBudget').val(parseInt(LocalBudget).toFixed(2));
    jQuery('#inputUExchange').val(parseInt(Exchange).toFixed(0));
    jQuery('#inputUExchangeValue').val(parseInt(ExchangeValue).toFixed(2));
   
}

//insert
function saveAnalyticalUnit() {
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

    let ChartQID = jQuery('#selectChartQID').val();
    argument.push(ChartQID); //ChartQID

    if (faltyValue(ChartQID))
        return;

    let AnalyticalQID = jQuery('#inputhiddeniQID').val();
    argument.push(AnalyticalQID); //ChartQID

    if (faltyValue(AnalyticalQID))
        return;

    argument.push(''); //iQID
    argument.push(''); //ID

    let iUID = jQuery('#inputUiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputUName').val();
    argument.push(Name); //Name

    argument.push(''); //Description

    let ProjectID = jQuery('#inputUProjectID').val();
    argument.push(ProjectID);

    let ContractNumber = jQuery('#inputUContractNumber').val();
    argument.push(ContractNumber);

    let ContractDate = jQuery('#inputUContractDate').val();
    argument.push(ContractDate);

    let StartDate = jQuery('#inputUStartDate').val();
    argument.push(StartDate); 

    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID);

    let Budget = jQuery('#inputUBudget').val();
    argument.push(Budget); 
    let LocalBudget = jQuery('#inputULocalBudget').val();
    argument.push(LocalBudget); 
    let Exchange = jQuery('#inputUExchange').val();
    argument.push(Exchange); 
    let ExchangeValue = jQuery('#inputUExchangeValue').val();
    argument.push(ExchangeValue); 

    argument.push(''); 
    argument.push(''); 

    let IsActive = true;
    argument.push(IsActive);

    argument.push(''); 
    argument.push('');
    argument.push(''); 



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Sp_Ins";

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
                ShowNewAnalyticalUnit(response.d);
                AnalyticalUnit_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#analyticalUnitsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#analyticalUnitsForm", "before");
            }
        }
    );
}
function ShowNewAnalyticalUnit(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divAnalytical", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row["ChartQID"];
        var AnalyticalQID = row["AnalyticalQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        newrowdetails += '<tr class="align-content-center" id="' + ChartQID + '-tr">';
        newrowdetails += '<tr class="align-content-center" id="' + AnalyticalQID + '-tr">';
        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal1" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyAnalyticalUnits').prepend(newrowdetails);

}

//update
function AnalatycalUnit_update() {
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
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);

    let AnalyticalQID = $('#inputhiddenAnalytical').val();
    argument.push(AnalyticalQID);

    let iQID = jQuery('#inputhiddenUiQID').val();
    argument.push(iQID); //iQID 0

    argument.push(''); 

    let iUID = jQuery('#inputUiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputUName').val();
    argument.push(Name); //Name

    argument.push(''); //Description

    let ProjectID = jQuery('#inputUProjectID').val();
    argument.push(ProjectID);

    let ContractNumber = jQuery('#inputUContractNumber').val();
    argument.push(ContractNumber);

    let ContractDate = jQuery('#inputUContractDate').val();
    argument.push(ContractDate);

    let StartDate = jQuery('#inputUStartDate').val();
    argument.push(StartDate);

    argument.push('');

    let Budget = jQuery('#inputUBudget').val();
    argument.push(Budget);
    let LocalBudget = jQuery('#inputULocalBudget').val();
    argument.push(LocalBudget);
    let Exchange = jQuery('#inputUExchange').val();
    argument.push(Exchange);
    let ExchangeValue = jQuery('#inputUExchangeValue').val();
    argument.push(ExchangeValue);

    argument.push('');
    argument.push('');


    //IsActive
    let IsActive = '';
    if ($("#checkboxIsActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive);
    argument.push('');
    argument.push('');
    argument.push(''); 


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Sp_Upd";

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
                AnalyticalUnit_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#analyticalUnitsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#analyticalUnitsForm", "before");
            }
        }
    );

}

//delete
function AnalatycalUnit_delete(iQID) {
    jQuery('#inputhiddenUiQID').val(iQID);
}
function AnalyticalUnit_Delete_confirm() {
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

    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//ChartQID

    let AnalyticalQID = $('#inputhiddenAnalytical').val();
    argument.push(AnalyticalQID);//ChartQID     

    let iQID = $('#inputhiddenUiQID').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Sp_Del";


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
                AnalyticalUnit_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#analyticalUnitsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function clearudata() {
    $('#inputhiddenUiQID').val('');

    //basictab    
    jQuery('#inputUiUID').val('');
    jQuery('#inputUName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#inputUProjectID').val('');
    jQuery('#inputUContractNumber').val('');
    jQuery('#inputUContractDate').val('');
    jQuery('#inputUStartDate').val('');
    jQuery('#selectCurrencyQID').val('');

    jQuery('#inputUBudget').val(0.0);
    jQuery('#inputULocalBudget').val(0.0);
    jQuery('#inputUExchange').val(0);
    jQuery('#inputUExchangeValue').val(0);
    $("#checkboxIsActive").prop("checked", false);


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
function InitAnalyticalUnit() {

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
                AnalyticalUnit_Qry();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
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


