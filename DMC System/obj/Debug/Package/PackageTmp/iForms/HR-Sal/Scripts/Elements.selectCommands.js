
//PayrollQID
function selectPayrollCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let payroll = jQuery('#SelectPayroll').val();

    if (payroll !== 'Load') {
        return;
    }

    jQuery('#loadpayrolloption').remove();

    jQuery('#loadPayroll').removeClass(["d-none"]);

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
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Payrolls.asmx/iHrS_Payrolls_Sp_Qry";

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
                initPayrollsCommands(response.d);
                jQuery('#loadPayroll').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectPayroll", "after");
            }
        });


}   

function initPayrollsCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgrouppayrolloption").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectPayroll", "after");
        return;
    }
    
    let payrolloption = '<optgroup id="optgrouppayrolloption" label="Payrolls List">\n';

    if (rows.iData.length === 0) {
        payrolloption += '<option value=""> No Data To Provide</option>\n';
    }

    if ($('#SelectPayroll').val() !== '') {
        $("#inputPayrollLbl").removeClass(["d-none"]);
    }
    else {
        $("#inputPayrollLbl").addClass(["d-none"]);
    }  

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let PayrollName = row["Name"];
        payrolloption += '<option value="' + iQID + '">' + PayrollName + '</option>\n';
    }
    payrolloption += '</optgroup>';
    jQuery('#SelectPayroll').append(payrolloption);
}  

//TypeQID 
function selectTypesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove(); 

    let type = jQuery('#SelectType').val();

    if (type !== 'Load') {
        return;
    }

    jQuery('#loadtypeoption').remove();

    jQuery('#loadType').removeClass(["d-none"]);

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
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/HR-Sal/Element_Types.asmx/iHrS_Element_Types_Sp_Qry";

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
                initTypesCommands(response.d);
                jQuery('#loadType').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectType", "after");
            }
        });


}

function initTypesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgrouptypeoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectType", "after");
        return;
    }

    let typeoption = '<optgroup id="optgrouptypeoptions" label="Types List">\n';

    if (rows.iData.length === 0) {
        typeoption += '<option value=""> No Data To Provide</option>\n';
    }

    if ($('#SelectType').val() !== '') {
        $("#inputTypeLbl").removeClass(["d-none"]);
    }
    else {
        $("#inputTypeLbl").addClass(["d-none"]);
    }    

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let TypeName = row["Name"];
        typeoption += '<option value="' + iQID + '">' + TypeName + '</option>\n';
    }
    typeoption += '</optgroup>';
    jQuery('#SelectType').append(typeoption);
}   


//CurrencyQID
function selectCurrenciesCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let currency = jQuery('#SelectCurrency').val();

    if (currency !== 'Load') {
        return;
    }

    jQuery('#loadcurrencyoption').remove();

    jQuery('#loadCurrency').removeClass(["d-none"]);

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
                initCurrenciesCommands(response.d);
                jQuery('#loadCurrency').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCurrency", "after");
            }
        });


}

function initCurrenciesCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    $("#optgroupcurrencyoptions").remove();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCurrency", "after");
        return;
    }

    let currencyoption= '<optgroup id="optgroupcurrencyoptions" label="Currencies List">\n';

    if (rows.iData.length === 0) {
        currencyoption+= '<option value=""> No Data To Provide</option>\n';
    }

    if ($('#SelectCurrency').val() !== '') {
        $("#inputCurrencyLbl").removeClass(["d-none"]);
    }
    else {
        $("#inputCurrencyLbl").addClass(["d-none"]);
    }  

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let CurrencyName = row["Name"];
        currencyoption+= '<option value="' + iQID + '">' + CurrencyName + '</option>\n';
    }
    currencyoption+= '</optgroup>';
    jQuery('#SelectCurrency').append(currencyoption);
}  



