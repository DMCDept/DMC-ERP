function initSelectCommands() {
    initChartCommands();
    
}

/*************************FILTERS*************************** */
//ChartQID
function initChartCommands() {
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
    argument.push(''); //CurrencyQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [iUID] ASC');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Charts.asmx/iGld_Charts_Sp_Qry";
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
                initCharts(response.d);
                $("#loadCharts").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Accounts", "before");
            }
        });
}

function initCharts(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
        return;
    }


    let chartData = '';

    if (rows.iData.length === 0) {
        chartData += '<p> No Data To Provide</p>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ChartName = row["Name"];
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="UpdateChart(\'' + ChartName + '\',this.name);">' + ChartName + '</button>\n';
        chartData += '</div>\n';
    }
    jQuery('#chartOptions').append(chartData);
}

//ContactQID
function selectContactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
        
    jQuery('#loadContact').removeClass(["d-none"]);
    
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);   
       
    var argument = [];
    argument.push('');//iQID
    argument.push('');//BirthZoneQID
    argument.push('');//MaritalQID
    argument.push('');//ReligionQID
    argument.push('');//NationalityQID
    argument.push('');//CurrencyQID
    argument.push('');//BusinessQID
    argument.push('');//BloodGroupQID
    argument.push('');//JobQID
    argument.push('');//SecondNationalityQID
    argument.push('');//ZoneQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DivisionQID
    argument.push('');//SectorQID
    argument.push('');//SectionQID
    argument.push('');//GroupQID
    argument.push('');//TemplateQID
    argument.push('');//RepQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";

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
                   
                initContactCommands(response.d);               
                jQuery('#loadContact').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectContact", "after");
            }
        });


}

function initContactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

   

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContact", "before");
        return;
    }

    jQuery('#SelectContact').html(''); 

    let Contactsoption = '<option value=""> Contacts List </option>\n'; 
    Contactsoption += '<optgroup id="optgroupContactsoptions" label="Contact List">\n';
    
    if (rows.iData.length === 0) {
        Contactsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ContactName = row["Name"];
        Contactsoption += '<option value="' + iQID + '">' + ContactName + '</option>\n';
    }
    Contactsoption += '</optgroup>';
    jQuery('#SelectContact').append(Contactsoption);
    jQuery('#SelectContact').val(Contactsoption);
}

//RepQID
function selectRepCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //if (argu !== 'Load') {      
    //    return;
    //}

    jQuery('#loadRep').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Reps.asmx/iCnt_Reps_Sp_Qry";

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
                initRepCommands(response.d);
                jQuery('#loadRep').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectRep", "after");
            }
        });


}

function initRepCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectRep", "after");
        return;
    }

    let Repsoption = '<optgroup id="optgroupRepsoptions" label="Rep List">\n';

    if (rows.iData.length === 0) {
        Repsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let RepName = row["Name"];
        Repsoption += '<option value="' + iQID + '">' + RepName + '</option>\n';
    }
    Repsoption += '</optgroup>';
    jQuery('#SelectRep').append(Repsoption);
}


function Account_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//ParentAccountQID
    argument.push('');//AccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID
    argument.push('');//ClassQID 
    argument.push('');//CategoryQID 
    argument.push('');//ClosingAccountQID
    argument.push('');//Top
    argument.push('iSub = 0 and isActive=1');//Where
    //BankAccountQID IS NULL
    argument.push('');//Keyword
    argument.push('ORDER BY IUID');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry_Select_Commend";
    //ShowProgressSmall("#divselectCurrancy");
    //ShowProgressSmall("#divselectAccountDebit");
    //ShowProgressSmall("#divselectAccountCredit");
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
                ShowAccount(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divContact_Accounts", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function ShowAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
        return;
    }

    //$('#selectAccount').html('');
    //$('#selectAccount').append('<option value="">Select</option>');


    $('#selectAccountDebit').html('');
    $('#selectAccountDebit').append('<option value="">Select</option>');

    $('#selectAccountCredit').html('');
    $('#selectAccountCredit').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        //$('#selectAccount').append(op);
        $('#selectAccountDebit').append(op);
        $('#selectAccountCredit').append(op);
    }


}

function filterAccountsCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountFilter").removeClass(["d-none"]); 
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID); //ChartQID
    argument.push(''); //iQID
    argument.push(''); //ParentAccountQID
    argument.push(''); //AccountantQID
    argument.push(''); //CurrencyQID
    argument.push(''); //AnalyticalQID
    argument.push(''); //AUnitQID
    argument.push(''); //BankAccountQID
    argument.push(''); //ClassQID
    argument.push(''); //CategoryQID
    argument.push('');//ClosingAccountQID
    argument.push('');//Top
    argument.push('iSub = 0 and isActive=1'); //Where
    argument.push(''); //Keyword
    argument.push('ORDER BY iUID');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry_Select_Commend";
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
                initAccountFilter(response.d);
                jQuery("#loadAccountFilter").addClass(["d-none"]);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#FilterByAccount", "before");
            }
        });
}

function initAccountFilter(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByAccount", "before");
        return;
    }

    $('#FilterByAccount').html('');
    $('#FilterByAccount').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#FilterByAccount').append(op);
        $('#FilterByAccount').val(iQID);
    }
}

/************************************************************** */

/*
//function Analyticals_Qry(event) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var Entrycred;

//    Entrycred = jQuery('#inputhiddenCredential').val();

//    Entrycred = JSON.parse(Entrycred);
//    var arr = [];
//    arr.push(Entrycred.h);
//    arr.push(Entrycred.m);
//    arr.push(Entrycred.u);

//    var argument = [];

//    let ChartQID = $('#inputhiddenChartQID').val();
//    argument.push(ChartQID);//ChartQID
//    argument.push('');//iQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Gld/Analyticals.asmx/iGld_Analyticals_Qry";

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
//                if (event === 'detail')
//                    ShowAnalyticals(response.d);
//                else
//                    ShowFilterAnalyticals(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divContact_Accounts", "before");
//            }
//        });

//}

//function ShowAnalyticals(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
//        return;
//    }

//    $('#SelectAnalyticals').html('');
//    $('#SelectAnalyticals').append('<option value="">Select</option>');

//    for (i = 0; i < rows.iData.length; ++i) {

//        var row = rows.iData[i];
//        var Name = row.Name;
//        var iQID = row.iQID;
//        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

//        $('#SelectAnalyticals').append(optionAnalyticals);

//    }
//}

//$("#SelectAnalyticals").change(function () {
//    let AnalyticalQID = $('#SelectAnalyticals  option:selected').val();//AnalyticalQID
//    if (faltyValue(AnalyticalQID))
//        $('#SelectAnalyticalUnits').prop('disabled', true);
//    else
//        $('#SelectAnalyticalUnits').prop('disabled', false);
//    Analytical_Units_Qry(AnalyticalQID, '');
//});

//function ShowFilterAnalyticals(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
//        return;
//    }
//    $('#SelectAnalyticalsFilter').html('');
//    $('#SelectAnalyticalsFilter').append('<option value="">Select</option>');
//    for (i = 0; i < rows.iData.length; ++i) {

//        var row = rows.iData[i];
//        var Name = row.Name;
//        var iQID = row.iQID;
//        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

//        $('#SelectAnalyticalsFilter').append(optionAnalyticals);

//    }
//}

//$("#SelectAnalyticalsFilter").change(function () {
//    let AnalyticalQID = $('#SelectAnalyticalsFilter  option:selected').val();//AnalyticalQID
//    if (faltyValue(AnalyticalQID === null)) {
//        jQuery('#SelectAnalyticalsUnitFilter').val('').trigger('change');
//        $('#SelectAnalyticalsUnitFilter').prop('disabled', true);
//    }
//    else
//        $('#SelectAnalyticalsUnitFilter').prop('disabled', false);
//    Analytical_Units_Qry(AnalyticalQID, 'ready');
//});


//function Analytical_Units_Qry(AnalyticalQID, event) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var Entrycred;

//    Entrycred = jQuery('#inputhiddenCredential').val();

//    Entrycred = JSON.parse(Entrycred);
//    var arr = [];
//    arr.push(Entrycred.h);
//    arr.push(Entrycred.m);
//    arr.push(Entrycred.u);

//    var argument = [];

//    let ChartQID = $('#inputhiddenChartQID').val();
//    argument.push(ChartQID);//ChartQID
//    if (faltyValue(AnalyticalQID))
//        argument.push('');//AnalyticalQID
//    else
//        argument.push(AnalyticalQID);
//    argument.push('');//iQID
//    argument.push('');//ParentUnitQID
//    argument.push('');//ClosingAccountQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Gld/Analytical_Units.asmx/iGld_Analytical_Units_Qry";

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
//                if (event === 'ready')
//                    ShowAnalyticalUnitsFilter(response.d);
//                else
//                    ShowAnalyticalUnits(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divContact_Accounts", "before");
//            }
//        });

//}

//function ShowAnalyticalUnits(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
//        return;
//    }

//    $('#SelectAnalyticalUnits').html('');
//    $('#SelectAnalyticalUnits').append('<option value="">Select</option>');

//    for (i = 0; i < rows.iData.length; ++i) {

//        var row = rows.iData[i];
//        var Name = row.Name;
//        var iQID = row.iQID;
//        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

//        $('#SelectAnalyticalUnits').append(optionAnalyticalUnits);

//    }
//}

//function ShowAnalyticalUnitsFilter(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
//        return;
//    }
//    $('#SelectAnalyticalsUnitFilter').html('');
//    $('#SelectAnalyticalsUnitFilter').append('<option value="">Select</option>');
//    for (i = 0; i < rows.iData.length; ++i) {

//        var row = rows.iData[i];
//        var Name = row.Name;
//        var iQID = row.iQID;
//        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

//        $('#SelectAnalyticalsUnitFilter').append(optionAnalyticalUnits);

//    }
//}

//function Currencies_Qry() {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    var Entrycred;

//    Entrycred = jQuery('#inputhiddenCredential').val();

//    Entrycred = JSON.parse(Entrycred);
//    var arr = [];
//    arr.push(Entrycred.h);
//    arr.push(Entrycred.m);
//    arr.push(Entrycred.u);

//    var argument = [];

//    argument.push('');//iQID
//    argument.push('');//CountryQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order


//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";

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
//                ShowCurrencies(response.d);

//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divContact_Accounts", "before");
//            }
//        });

//}

//function ShowCurrencies(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
//        return;
//    }
//    $('#selectCurrancy').html('');
//    $('#selectCurrancy').append('<option value="">Select</option>');


//    $('#selectCurrencyDebit').html('');
//    $('#selectCurrencyDebit').append('<option value="">Select</option>');


//    $('#selectCurrencyCredit').html('');
//    $('#selectCurrencyCredit').append('<option value="">Select</option>');

//    for (i = 0; i < rows.iData.length; ++i) {

//        var row = rows.iData[i];
//        var Name = row.Name;
//        var iQID = row.iQID;
//        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

//        $('#selectCurrancy').append(optionCurrancy);
//        $('#selectCurrencyDebit').append(optionCurrancy);
//        $('#selectCurrencyCredit').append(optionCurrancy);

//    }
//}

*/

//CurrencyQID

function SelectCurrencyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

  
    $("#loadCurrency").removeClass(["d-none"]);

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
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Currencies.asmx/iBas_Currencies_Qry";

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
                $("#loadCurrency").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCurrency", "before");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCurrency", "before");
        return;
    }

    //jQuery('#optgroupCurrencyOptions').remove();
    let Currencyoption = '<optgroup id="optgroupCurrencyOptions" label="Currency List">\n';

    if (rows.iData.length === 0) {
        Currencyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CurrencyName = row["Name"];
        Currencyoption += '<option value="' + iQID + '">' + CurrencyName + '</option>\n';
    }
    Currencyoption += '</optgroup>';
    jQuery('#SelectCurrency').append(Currencyoption);
}


//BankAccountQID
function SelectBankAccountCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadBankAccount').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Description ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Bank_Accounts.asmx/iGld_Bank_Accounts_Qry";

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
                initBankAccountsCommands(response.d);
                jQuery('#loadBankAccount').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectBankAccount", "before");
            }
        });


}

function initBankAccountsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectBankAccount').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectBankAccount", "before");
        return;
    }

    //let BankAccountoption = '<option value="">Select Bank Account</option>\n';
    //BankAccountoption += '<optgroup id="optBankAccountBankAccountoptions" label="BankAccounts List">\n';

    let BankAccountoption = '<optgroup id="optBankAccountOptions" label="Bank Account List">\n';

    if (rows.iData.length === 0) {
        BankAccountoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Description = row["Description"];
        BankAccountoption += '<option value="' + iQID + '">' + Description + '</option>\n';
    }
    BankAccountoption += '</optgroup>';
    jQuery('#SelectBankAccount').append(BankAccountoption);
}

//AnalyticalQID
function SelectAnalyticalCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadAnalytical').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Analyticals.asmx/iGld_Analyticals_Qry";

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
                initAnalyticalsCommands(response.d);
                jQuery('#loadAnalytical').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectAnalytical", "before");
            }
        });


}

function initAnalyticalsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectAnalytical').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectAnalytical", "before");
        return;
    }

    //let Analyticaloption = '<option value="">Select Analytical</option>\n';
    //Analyticaloption += '<optgroup id="optgroupAnalyticaloptions" label="Analyticals List">\n';

    let Analyticaloption = '<optgroup id="optgroupAnalyticaloptions" label="Analyticals List">\n';

    if (rows.iData.length === 0) {
        Analyticaloption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Analyticaloption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Analyticaloption += '</optgroup>';
    jQuery('#SelectAnalytical').append(Analyticaloption);    
}

$("#SelectAnalytical").change(function () {
    let AnalyticalQID = $('#SelectAnalytical  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID === null)) {
        jQuery('#SelectAnalyticalsUnit').val('').trigger('change');
        $('#SelectAnalyticalsUnit').prop('disabled', true);
    }
    else
        $('#SelectAnalyticalsUnit').prop('disabled', false);
        SelectAnalyticalsUnitCommands(AnalyticalQID);

});

//AUnitsQID

function SelectAnalyticalsUnitCommands(AnalyticalQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    jQuery('#loadAnalyticalsUnit').removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
        let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    if (faltyValue(AnalyticalQID) || AnalyticalQID === 'Load' || AnalyticalQID === "Load")
        argument.push('');//AnalyticalQID
    else
        argument.push(AnalyticalQID);
    argument.push('');//iQID
    argument.push('');//ParentUnitQID
    argument.push('');//ClosingAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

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
                initAnalytical_UnitssCommands(response.d);
                jQuery('#loadAnalyticalsUnit').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectAnalyticalsUnit", "after");
            }
        });


}

function initAnalytical_UnitssCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#SelectAnalyticalsUnit').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectAnalyticalsUnit", "after");
        return;
    }

    //let Analytical_Unitsoption = '<option value="">Select Analytical_Units</option>\n';
    //Analytical_Unitsoption += '<optgroup id="optAnalytical_UnitsAnalytical_Unitsoptions" label="Analytical_Unitss List">\n';

    let Analytical_Unitsoption = '<optgroup id="optAnalytical_UnitsOptions" label="Analytical Unitss List">\n';

    if (rows.iData.length === 0) {
        Analytical_Unitsoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        Analytical_Unitsoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Analytical_Unitsoption += '</optgroup>';
    jQuery('#SelectAnalyticalsUnit').append(Analytical_Unitsoption);
}

