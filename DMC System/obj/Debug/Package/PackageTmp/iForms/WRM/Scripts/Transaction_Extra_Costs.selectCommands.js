

/*Transaction_Extra_Costs select commands*/

//CostQID ==> [iWrm].[Extra_Costs]
function selectCostCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Cost = jQuery('#SelectCost').val();

    if (Cost !== 'Load') {
        return;
    }

    jQuery('#loadCostOption').remove();

    $("#loadCost").removeClass(["d-none"]);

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
    argument.push('ORDER BY [Name] ASC');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extra_Costs.asmx/iWrm_Extra_Costs_Sp_Qry";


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
                initCostCommands(response.d);
                jQuery('#loadCost').addClass(["d-none"]);
                jQuery('#reqCostQIDLbl').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCost", "before");
            }
        });


}

function initCostCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCost", "before");
        return;
    }

    let Costoption = '<optgroup id="optgroupCostoptions" label="Cost List">\n';

    if (rows.iData.length === 0) {
        Costoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CostName = row["Name"];
        Costoption += '<option value="' + iQID + '">' + CostName + '</option>\n';
    }
    Costoption += '</optgroup>';
    jQuery('#SelectCost').append(Costoption);
}

function getCostName(CostQID) {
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
    if (CostQID === 'Load' || CostQID === '')
        return;
    argument.push(CostQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order
    argument.push('');//iAccountQID

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Extra_Costs.asmx/iWrm_Extra_Costs_Sp_Qry";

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
                initCostName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCost", "before");
            }
        });


}

function initCostName(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectContact", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let CostName = row["Name"];
    $('#inputhiddenCostName').val(CostName);

}


//CurrencyQID ==> [iBas].[Currencies]
function selectCurrencyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Currency = jQuery('#SelectCurrencyQID').val();

    if (Currency !== 'Load') {
        return;
    }

    jQuery('#loadCurrencyOption').remove();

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
                jQuery('#loadCurrency').addClass(["d-none"]);
                jQuery('#reqCurrencyQIDLbl').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCurrencyQID", "before");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCurrencyQID", "before");
        return;
    }

    let Currencyoption = '<optgroup id="optgroupCurrencyoptions" label="Currency List">\n';

    if (rows.iData.length === 0) {
        Currencyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let CurrencyName = row["Name"];
        Currencyoption += '<option value="' + iQID + '">' + CurrencyName + '</option>\n';
    }
    Currencyoption += '</optgroup>';
    jQuery('#SelectCurrencyQID').append(Currencyoption);
}

function getCurrencyName(CurrencyQID) {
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
    if (CurrencyQID === 'Load' || CurrencyQID === '')
        return;
    argument.push(CurrencyQID);//iQID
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
                initCurrencyName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectCurrencyQID", "before");
            }
        });


}

function initCurrencyName(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectCurrencyQID", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let CurrencyName = row["Name"];
    $('#inputhiddenCurrencyName').val(CurrencyName);

}


/*Transaction_Products_Extra_Costs select commands*/

//ClearanceCurrencyQID  ==> [iBas].[Currencies] 

function selectClearanceCurrencyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let ClearanceCurrency = jQuery('#SelectClearanceCurrencyQID').val();

    if (ClearanceCurrency !== 'Load') {
        return;
    }

    jQuery('#loadClearanceCurrencyOption').remove();

    $("#loadClearanceCurrency").removeClass(["d-none"]);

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
                initClearanceCurrencyCommands(response.d);
                jQuery('#loadClearanceCurrency').addClass(["d-none"]);
                jQuery('#reqClearanceCurrencyQIDLbl').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectClearanceCurrencyQID", "before");
            }
        });


}

function initClearanceCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectClearanceCurrencyQID", "before");
        return;
    }

    let ClearanceCurrencyoption = '<optgroup id="optgroupClearanceCurrencyoptions" label="ClearanceCurrency List">\n';

    if (rows.iData.length === 0) {
        ClearanceCurrencyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let ClearanceCurrencyName = row["Name"];
        ClearanceCurrencyoption += '<option value="' + iQID + '">' + ClearanceCurrencyName + '</option>\n';
    }
    ClearanceCurrencyoption += '</optgroup>';
    jQuery('#SelectClearanceCurrencyQID').append(ClearanceCurrencyoption);
}

function getClearanceCurrencyName(ClearanceCurrencyQID) {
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
    if (ClearanceCurrencyQID === 'Load' || ClearanceCurrencyQID === '')
        return;
    argument.push(ClearanceCurrencyQID);//iQID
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
                initClearanceCurrencyName(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#SelectClearanceCurrencyQID", "before");
            }
        });


}

function initClearanceCurrencyName(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#SelectClearanceCurrencyQID", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let iQID = row["iQID"];
    let ClearanceCurrencyName = row["Name"];
    $('#inputhiddenClearanceCurrencyName').val(ClearanceCurrencyName);

}

function selectCurrencyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCurrencySelect").removeClass(["d-none"]);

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
                initCurrencyCommands(response.d);
                jQuery('#loadCurrencySelect').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCurrencyQID", "before");
            }
        });


}

function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCurrencyQID", "before");
        return;
    }

    let Currencyoption = '<optgroup id="optgroupCurrencyoptions" label="Currency List">\n';

    if (rows.iData.length === 0) {
        Currencyoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        Currencyoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    Currencyoption += '</optgroup>';
    jQuery('#selectCurrencyQID').append(Currencyoption);
}
