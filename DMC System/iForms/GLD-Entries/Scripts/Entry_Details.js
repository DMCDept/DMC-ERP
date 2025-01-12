/*   if (iQID !== '') {
jQuery('#optgroupEntry_DetailsQIDoption').html('');
jQuery('#optgroupEntry_DetailsQIDoption').append('<option value="' + iQID + '">' + Name + '</option>');
$('#inputhiddeniQID').val(iQID);
    selectEntry_DetailsCommands();

    }*/

jQuery(window).ready(
    function () {
        InitEntry_Details();
    }
);


function initCurrentChart() {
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
    argument.push('Top 1');//Top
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
                getChart(response.d);
                $("#loadCharts").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntries", "before");
            }
        });
}

function getChart(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }


    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ChartName = row["Name"];

        UpdateChart(ChartName, iQID);
    }
}
function UpdateChart(ChartName, iQID) {
    jQuery('#aChartsModal').text(ChartName);
    $('#inputhiddenChartQID').val(iQID);
    //Entries_Detail_Qry(iQID);
    selectPeriodCommands(iQID);
}

//Qry
function Entries_Detail_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //var argu = arg.split(';');
    //var ChartQID = argu[0];
    //var iQID = argu[1];

    var argument = [];
    let ChartQID = jQuery('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID
    argument.push('');//EntryQID
    argument.push('');//DetailID
    argument.push('');//YearQID
    let PeriodQID = jQuery('#selectPeriodQID').val();
    argument.push(PeriodQID);//PeriodQID

    argument.push('');//CurrencyQID
    argument.push('');//AccountantQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//SourceDetailID

    let DatefromSplit = $('#inputDatefromfilter').val().split('/');//Where
    let currentDatefrom = DatefromSplit[0] + '/' + DatefromSplit[1] + '/' + DatefromSplit[2];

    let DatetoSplit = $('#inputDateTofilter').val().split('/');//Where
    let currentDateTo = DatetoSplit[0] + '/' + DatetoSplit[1] + '/' + DatetoSplit[2];

    let where = '[EntryQID] IN (SELECT [iQID] FROM [iGld].[Entries] Where [IsConfirmed] = 1)';

    if (!faltyValue(currentDatefrom)) {
        where += ' AND Date >= \'' + currentDatefrom + '\'';
    }

    if (!faltyValue(currentDateTo)) {
        where += ' AND Date <= \'' + currentDateTo + '\'';
    }


    argument.push('');//Top
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    let includeClosedTransactions = '';
    if ($("#checkboxClosedTransactions").is(':checked'))
        includeClosedTransactions = true;
    else
        includeClosedTransactions = false;


    var srv = "";
    srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Pivot_Sp_Qry";



    ShowProgressSmall("#divEntries_detail");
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

                ShowEntriesDetail(response.d);
                ShowEntry_DetailsResults(response.d)
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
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
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Detailss.asmx/iGld_Entry_Detailss_Sp_Qry";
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
                ShowEntriesDetail(response.d);
                ShowEntry_DetailsResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntry_Details", "before");
            }
        });


}

function ShowEntriesDetail(result) {
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    // Prepare the data array
    var data = rows.iData.map(row => ({
        AccountQID: row["AccountQID_Name"],
        Description: row["Description"],
        DebitValue: parseFloat(row["DebitValue"].replace(/,/g, "")) || 0,
        CraidetValue: parseFloat(row["CraidetValue"].replace(/,/g, "")) || 0,
        Currency: row["CurrencyQID_Name"],
        ExchangeValue: parseFloat(row["ExchangeValue"]) || 0,
        Analytical: row["AnalyticalQID_Name"],
        AnalyticalUnit: row["AUnitQID_Name"]
    }));

    // Bind data to the pivot grid
    initializePivotGrid(data);
}

function initializePivotGrid(data) {
    // Debugging Data
    console.log("Data for Pivot Grid:", data);

    // Define the data source
    var source = {
        localdata: data,
        datatype: "array",
        datafields: [
            { name: 'AccountQID', type: 'string' },
            { name: 'Description', type: 'string' },
            { name: 'DebitValue', type: 'number' },
            { name: 'CraidetValue', type: 'number' },
            { name: 'Currency', type: 'string' },
            { name: 'ExchangeValue', type: 'number' },
            { name: 'Analytical', type: 'string' },
            { name: 'AnalyticalUnit', type: 'string' }
        ]
    };

    var dataAdapter = new $.jqx.dataAdapter(source);
    dataAdapter.dataBind();

    // Create the Pivot Data Source
    var pivotDataSource = new $.jqx.pivot(dataAdapter, {
        customAggregationFunctions: {
            'variance': function (values) {
                if (values.length <= 1) return 0;
                let mean = values.reduce((sum, value) => sum + value, 0) / values.length;
                let variance = values.reduce((ssum, value) => ssum + Math.pow(value - mean, 2), 0) / values.length;
                return variance;
            }
        },
        pivotValuesOnRows: false,
        fields: [
            { dataField: 'AccountQID', text: 'Account QID' },
            { dataField: 'Description', text: 'Description' },
            { dataField: 'DebitValue', text: 'Debit Value' },
            { dataField: 'CraidetValue', text: 'Credit Value' },
            { dataField: 'Currency', text: 'Currency' },
            { dataField: 'ExchangeValue', text: 'Exchange Value' },
            { dataField: 'Analytical', text: 'Analytical' },
            { dataField: 'AnalyticalUnit', text: 'Analytical Unit' }
        ],
        rows: [
            { dataField: 'AccountQID', text: 'Account QID' },
            { dataField: 'Analytical', text: 'Analytical' }
        ],
        columns: [
            { dataField: 'Currency', align: 'left' }
        ],
        values: [
            {
                dataField: 'DebitValue',
                function: 'sum',
                text: 'Total Debit',
                formatSettings: { decimalPlaces: 2, thousandsSeparator: ',' }
            },
            {
                dataField: 'CraidetValue',
                function: 'sum',
                text: 'Total Credit',
                formatSettings: { decimalPlaces: 2, thousandsSeparator: ',' }
            },
        ]
    });

    // Localization for the designer
    var localization = {
        fieldsLabel: "Fields",
        rowsLabel: "Rows",
        columnsLabel: "Columns",
        valuesLabel: "Values",
        close: "Close"
    };

    try {
        // Initialize Pivot Grid
        $("#myPivotGrid").jqxPivotGrid({
            source: pivotDataSource,
            localization: localization,
            treeStyleRows: true,
            autoResize: false,
            multipleSelectionEnabled: true
        });

        // Get Pivot Grid Instance
        var pivotGridInstance = $("#myPivotGrid").jqxPivotGrid("getInstance");

        // Initialize Pivot Designer
        $("#pivotDesigner").jqxPivotDesigner({
            target: pivotGridInstance
        });

        // Debug success
        console.log("Pivot Grid and Designer initialized successfully.");
    } catch (error) {
        console.error("Error initializing pivot grid or designer:", error);
    }
}

function iExportExcel() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();
    cred = JSON.parse(cred);

    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    $("#MembersLoad").removeClass(["d-none"]);

    var argument = [];
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iExportExcel";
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
                alert("excel sheet downloaded successfuly");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalytical", "before");
            }
        });


}

function ShowEntry_DetailsResults(result) {

    var rows = JSON.parse(result);

    var TotalRecord = jQuery('#atotalnumberTable').html();
    jQuery('#atotalnumberTable').html('');
    var Records = jQuery('#atotalnumbersearch').html();
    jQuery('#atotalnumbersearch').html('');
    var Result = jQuery('#spantotalnumberGrid').html();
    jQuery('#spantotalnumberGrid').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.NoOfRecord;
    var tRecords = rows.ResultNoOfRecord;
    var tResult = rows.NoOfRecordGrid;


    $('#atotalnumberTable').append(tRecordsNo);
    $('#atotalnumbersearch').append(tRecords);
    $('#spantotalnumberGrid').append(tResult);

}

//isert or update 
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveEntry_Details();
    }
    else {
        Entry_Details_update();
    }
}

//view
function Entry_Details_View(event, iQID) {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Sp_Qry";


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
                    ViewEntry_Details(response.d);
                }
                if (event === 'DeleteCick') {
                    Entry_Details_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntry_Details", "before");
            }
        });


}
function ViewEntry_Details(result) {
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
    let AccountantQID = row["AccountantQID"];
    let AccountantQID_Name = row["AccountantQID_Name"];

    let CurrencyQID = row["CurrencyQID"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];

    let IsActive = row["IsActive"];
    let Levels = row["Levels"];
    let Settings = row["Settings"];
    let Validator = row["Validator"];
    let GenerateUID = row["GenerateUID"];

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
        jQuery('#optgroupEntry_DetailsQIDoption').html('');
        jQuery('#optgroupEntry_DetailsQIDoption').append('<option value="' + iQID + '">' + Name + '</option>');
        $('#inputhiddeniQID').val(iQID);
    }
    //basictab    
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputDescription').val(Description);

    if (AccountantQID !== '') {
        jQuery('#optgroupAccountantQIDoption').html('');
        jQuery('#optgroupAccountantQIDoption').append('<option value="' + AccountantQID + '">' + AccountantQID_Name + '</option>');
        jQuery('#selectAccountantQID').val(AccountantQID);
    }

    if (CurrencyQID !== '') {
        jQuery('#optgroupCurrencyQIDoption').html('');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>');
        jQuery('#selectCurrencyQID').val(CurrencyQID);
    }

    if (IsActive === true || IsActive === 'True')
        $("#checkboxIsActive").prop("checked", true);
    else
        $("#checkboxIsActive").prop("checked", false);
    jQuery('#inputLevels').val(Levels);
    jQuery('#inputSettings').val(Settings);
    jQuery('#inputValidator').val(Validator);

    if (GenerateUID === true || GenerateUID === 'True')
        $("#checkboxGenerateUID").prop("checked", true);
    else
        $("#checkboxGenerateUID").prop("checked", false);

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
function saveEntry_Details() {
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

    let AccountantQID = jQuery('#selectAccountantQID').val();
    argument.push(AccountantQID); //Start


    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //date

    //Apply
    let IsActive = '';
    if ($("#checkboxIsActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive);


    let Levels = jQuery('#inputLevels').val();
    argument.push(Levels);

    let Settings = jQuery('#inputSettings').val();
    argument.push(Settings); //TypeQID

    let Validator = jQuery('#inputValidator').val();
    argument.push(Validator); //Validator

    //Apply
    let GenerateUID = '';
    if ($("#checkboxGenerateUID").is(':checked'))
        GenerateUID = true;
    else
        GenerateUID = false;
    argument.push(GenerateUID);


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Detailss.asmx/iGld_Entry_Detailss_Sp_Ins";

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
                ShowNewEntry_Details(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntry_Details", "before");
            }
        }
    );
}
function ShowNewEntry_Details(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntry_Detailss", "before");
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
        var CurrencyQID = row["CurrencyQID"];
        var IsActive = row["IsActive"];
        var GenerateUID = row["GenerateUID"];

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-CurrencyQIDField">' + CurrencyQID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-IsActiveField">' + IsActive + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-GenerateUIDField">' + GenerateUID + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyEntry_Detailss').prepend(newrowdetails);

}

//update
function Entry_Details_update() {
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

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let AccountantQID = jQuery('#selectAccountantQID').val();
    argument.push(AccountantQID); //Start


    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //date

    //Apply
    let IsActive = '';
    if ($("#checkboxIsActive").is(':checked'))
        IsActive = true;
    else
        IsActive = false;
    argument.push(IsActive);


    let Levels = jQuery('#inputLevels').val();
    argument.push(Levels);

    let Settings = jQuery('#inputSettings').val();
    argument.push(Settings); //TypeQID

    let Validator = jQuery('#inputValidator').val();
    argument.push(Validator); //Validator

    //Apply
    let GenerateUID = '';
    if ($("#checkboxGenerateUID").is(':checked'))
        GenerateUID = true;
    else
        GenerateUID = false;
    argument.push(GenerateUID);


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Detailss.asmx/iGld_Entry_Detailss_Sp_Upd";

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
                Entry_Details_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntry_Details", "before");
            }
        }
    );

}

//delete
function Entry_Details_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Entry_Details_Delete_confirm() {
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

    var srv = "/iServices/Core/Gld/Entry_Detailss.asmx/iGld_Entry_Detailss_Sp_Del";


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
                Entry_Details_Qry();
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
function InitEntry_Details() {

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
                initCurrentChart();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewEntry_Detailss() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    selectAccountantCommands();
    selectCurrencyCommands();
    selectEntry_DetailsCommands();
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

function selectPeriodCommands(ChartQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadPeriodQID").removeClass(["d-none"]);


    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push(ChartQID);//iQID
    argument.push('');//iQID
    argument.push('');//CountryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Fiscal_Year_Periods.asmx/iGld_Fiscal_Year_Periods_Qry";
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
                initPeriodCommands(response.d);
                $("#loadPeriodQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectPeriodQID", "after");
            }
        });


}

function initPeriodCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupPeriodQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectPeriodQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupPeriodQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupPeriodQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let PeriodQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        PeriodQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#optgroupPeriodQIDoption').append(PeriodQIDoption);
    $("#selectPeriodQID").val('');
}
