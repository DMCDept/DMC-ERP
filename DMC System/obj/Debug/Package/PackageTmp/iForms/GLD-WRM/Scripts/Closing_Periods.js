
jQuery(window).ready(
    function () {
        InitClosing_Periods();
    }
);

//Filters
//filterKeeperQID
function GetCurrentKeeper() {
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
    argument.push('');//ContactQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Keepers.asmx/iWrm_CurrentKeepers_Qry";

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
                GetKeeperQID(response.d);
                let KeeperLbl = jQuery('#CurrentKeeperLbl').html();
                if (KeeperLbl.includes('Loading...'))
                    return;
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divTransactions", "before");
            }
        });
}

function GetKeeperQID(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divTransactions", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        var iQID = row["iQID"];
        var ContactQID = row["ContactQID"];
        var ContactQID_Name = row["ContactQID_Name"];

        let keeper = $('#inputhiddenKeeper').val();

        if (keeper === '')
            $('#inputhiddenKeeper').val(iQID);

        jQuery('#labelKeeperQID').text(iQID);
        jQuery('#CurrentKeeperLbl').text(ContactQID_Name);
    }
}

//filterYearQID
function filterYearsCommands() {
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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Years.asmx/iWrm_Warehouse_Years_Sp_Qry";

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
                initYearsFilter(response.d);
                jQuery('#loadYear').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByYear", "before");
            }
        });


}

function initYearsFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByYear", "before");
        return;
    }

    let yearsfilter = '<optgroup id="optgroupyearsfilter" label="Years List">\n';

    if (rows.iData.length === 0) {
        yearsfilter += '<option value=""> No Data To Provide</option>\n';
    }
    let SelectCurrentYear = '';

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let YearName = row["Name"];
        yearsfilter += '<option value="' + iQID + '">' + YearName + '</option>\n';

        if (String(YearName).includes(currentYear)) {
            SelectCurrentYear = iQID;
        }
    }
    yearsfilter += '</optgroup>';
    jQuery('#FilterByYear').append(yearsfilter);

    jQuery('#FilterByYear').val(SelectCurrentYear);
    $("#FilterByYear").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

    filterPeriodCommands(SelectCurrentYear);
}

//filterPeriodQID
function filterPeriodCommands(YearQID) {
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
    //argument.push(''); //YearQID
    //if (YearQID === null || YearQID === "undefined" || YearQID === "Select")
    //if (YearQID === null && YearQID === 'undefined' && YearQID === '')
    if (faltyValue(YearQID))
        argument.push('');//YearQID
    else
        argument.push(YearQID);    //YearQID 
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By [iUID] ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouse_Year_Periods.asmx/iWrm_Warehouse_Year_Periods_Sp_Qry";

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
                initPeriodFilter(response.d);
                jQuery('#loadPeriod').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByPeriod", "before");
            }
        });


}

function initPeriodFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByPeriod", "before");
        return;
    }
    $('#FilterByPeriod').html('');
    let periodfilter = '<optgroup id="optgroupperiodfilter" label="Periods List">\n';

    if (rows.iData.length === 0) {
        periodfilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let PeriodName = row["Name"];
        periodfilter += '<option value="' + iQID + '">' + PeriodName + '</option>\n';
    }
    periodfilter += '</optgroup>';
    jQuery('#FilterByPeriod').append(periodfilter);
}

//filterWarehouseQID
function filterWarehouseCommands() {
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
    argument.push('');//WarehouseQID
    argument.push('');//TypeQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//DegreeQID
    argument.push('');//KeeperQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Warehouses.asmx/iWrm_Warehouses_Sp_Qry";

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
                initWarehouseFilter(response.d);
                jQuery('#loadSystemWareHouse').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterSystemWareHouse", "before");
            }
        });


}

function initWarehouseFilter(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterSystemWareHouse", "before");
        return;
    }

    let warehousefilter = '<optgroup id="optgroupwarehousefilter" label="Warehouse List">\n';

    if (rows.iData.length === 0) {
        warehousefilter += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let WarehouseName = row["Name"];
        warehousefilter += '<option value="' + iQID + '">' + WarehouseName + '</option>\n';
    }
    warehousefilter += '</optgroup>';
    jQuery('#FilterSystemWareHouse').append(warehousefilter);
}

//filterImpactQID
function filterImpactCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //jQuery('#loadimpactoption').remove();

    jQuery('#loadImpactFilter').removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//RepQID
    argument.push('');//TypeQID
    argument.push('');//Top
    let where = 'Impact = \'A00\'';
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('ORDER BY [Name] ASC');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Wrm/Transaction_Impact.asmx/iWrm_Transaction_Impact_Sp_Qry";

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
                initImpactCommands(response.d);
                jQuery('#loadImpactFilter').addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#FilterByImpactQID", "before");
            }
        });


}

function initImpactCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#FilterByImpactQID", "before");
        return;
    }

    //jQuery('#optgroupimpactoptions').remove();
    let impactoption = '<optgroup id="optgroupimpactoptions" label="Impact List">\n';

    if (rows.iData.length === 0) {
        impactoption += '<option value=""> No Data To Provide</option>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];

        let iUID = row["iUID"];
        let ImpactName = row["Name"];
        // ImpactName += '(' + iUID + ')'
        impactoption += '<option value="' + iQID + '">' + ImpactName + ' (' + iUID + ')</option>\n';
    }
    impactoption += '</optgroup>';
    jQuery('#FilterByImpactQID').append(impactoption);
}


//Close Periods
function Closing_PeriodsProcedure() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    //$("#loadCalculate").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    argument.push('');//ProcessQID  

    let YearQID = jQuery('#FilterByYear').val();
    if (faltyValue(YearQID))
        argument.push('');//YearQID
    else
        argument.push(YearQID);//YearQID

    let PeriodQID = jQuery('#FilterByPeriod').val();
    if (faltyValue(PeriodQID))
        argument.push('');//PeriodQID
    else
        argument.push(PeriodQID);//PeriodQID

    let KeeperQID = $('#inputhiddenKeeper').val();
    argument.push(KeeperQID);//KeeperQID

    let ImpactQID = jQuery('#FilterByImpactQID').val();
    argument.push(ImpactQID);//ImpactQID  

    let SystemWarehouseQID = jQuery('#FilterSystemWareHouse').val();
    argument.push(SystemWarehouseQID);//SystemWarehouseQID

    let RecalcBalance = '';
    if ($("#checkboxRecalcBalance").is(':checked'))
        RecalcBalance = true;
    else
        RecalcBalance = false;
    argument.push(RecalcBalance); //RecalcBalance


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prc/Wrm/Wrm_Processes.asmx/iWrm_Closing_Periods";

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
                //$("#loadCalculate").addClass(["d-none"]);
                //AlertDissmissalText("Item Card Calculated Successfully!", "Success", "#divClosing_Periods-Grid", "before");
                var rows = JSON.parse(response.d);
                var msg = rows.iMessage;
                var cls = rows.iClass;
                var row = rows.iData[0];
                var iQID = row["iQID"];
                setInterval(function () {
                    //code goes here that will be run every 5 seconds.    
                    Processes_Qry(iQID);
                    Process_Steps_Qry(iQID);
                    Process_Arguments_Qry(iQID);
                }, 10000);
                //Processes_Qry(iQID);
                //Process_Steps_Qry(iQID);
                //Process_Arguments_Qry(iQID);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClosing_Periods", "before");
            }
        });


}


//Qry Processes
function Processes_Qry(iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#ProcessesLoad").removeClass(["d-none"]);

    var cred;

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

    var srv = "/iServices/Core/Prc/Wrm/Wrm_Processes.asmx/iWrm_Processes_Qry";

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
                ShowProcesses(response.d);
                $("#ProcessesLoad").addClass(["d-none"]);
                AlertDissmissalText("Processes Generated Successfully!", "Info", "#divClosing_Periods", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClosing_Periods", "before");
            }
        });

}

function ShowProcesses(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divClosing_Periods", "before");
        return;
    }

    var row = rows.iData;

    $('#tableProcesses').dataTable({
        destroy: true,
        data: row,
        sort: false,
        //scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        //ServerSide: true,
        //"createdRow": function (row, data, dataIndex) { $(row).addClass('#');},
        columns: [
            { 'data': 'iUID' }, // 0 
            { 'data': 'Description' }, // 1
            { 'data': 'Procedure' }, // 2
            { 'data': 'PlanedDateTime' }, // 3
            { 'data': 'StartDateTime' }, // 4
            { 'data': 'EndDateTime' }, // 5
            { 'data': 'iUser' }, // 6
            { 'data': 'Status' }, // 7
            { 'data': 'SystemMessage' }, // 8
            { 'data': 'iLang' }, // 9
            { 'data': 'Steps' } // 10
        ],

        //dom: 'Bfrtip',
        //buttons: [
        //    'copy', 'csv', 'excel', {
        //        'extend': 'pdfHtml5'
        //    },

        //    {
        //        extend: 'print',
        //        messageTop:  function () {
        //            return headtext;

        //        }

        //    }//, 'pageLength'
        //]
    });
}


//Qry Process Steps
function Process_Steps_Qry(ProcessQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Process_StepsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    argument.push(ProcessQID);//ProcessQID   
    argument.push('');//SID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prc/Wrm/Wrm_Process_Steps.asmx/iWrm_Process_Steps_Qry";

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
                ShowProcess_Steps(response.d);
                $("#Process_StepsLoad").addClass(["d-none"]);
                AlertDissmissalText("Process Steps Generated Successfully!", "Info", "#divClosing_Periods", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClosing_Periods", "before");
            }
        });

}

function ShowProcess_Steps(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divClosing_Periods", "before");
        return;
    }

    var row = rows.iData;

    $('#tableProcess_Steps').dataTable({
        destroy: true,
        data: row,
        sort: false,
        //scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        //ServerSide: true,
        //"createdRow": function (row, data, dataIndex) { $(row).addClass('#');},
        columns: [
            { 'data': 'Description' }, // 0 
            { 'data': 'Results' }, // 1
            { 'data': 'StartDateTime' }, // 2
            { 'data': 'EndDateTime' }, // 3
            { 'data': 'Status' } // 4
        ],

        //dom: 'Bfrtip',
        //buttons: [
        //    'copy', 'csv', 'excel', {
        //        'extend': 'pdfHtml5'
        //    },

        //    {
        //        extend: 'print',
        //        messageTop: function () {
        //            return headtext;

        //        }

        //    }//, 'pageLength'
        //]
    });
}

//Qry Process Arguments
function Process_Arguments_Qry(ProcessQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Process_ArgumentsLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    var argument = [];

    argument.push(ProcessQID);//ProcessQID   
    argument.push('');//SID   
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Prc/Wrm/Wrm_Process_Arguments.asmx/iWrm_Process_Arguments_Qry";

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
                ShowProcess_Arguments(response.d);
                $("#Process_ArgumentsLoad").addClass(["d-none"]);
                AlertDissmissalText("Process Arguments Generated Successfully!", "Info", "#divClosing_Periods", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divClosing_Periods", "before");
            }
        });

}

function ShowProcess_Arguments(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divClosing_Periods", "before");
        return;
    }

    var row = rows.iData;

    $('#tableProcess_Arguments').dataTable({
        destroy: true,
        data: row,
        sort: false,
        //scrollY: "450px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100', '150', '200', 'Show All']],
        //ServerSide: true,
        //"createdRow": function (row, data, dataIndex) { $(row).addClass('#');},
        columns: [
            { 'data': 'Name' }, // 0 
            { 'data': 'Value' } // 1
        ],

        //dom: 'Bfrtip',
        //buttons: [
        //    'copy', 'csv', 'excel', {
        //        'extend': 'pdfHtml5'
        //    },

        //    {
        //        extend: 'print',
        //        messageTop: function () {
        //            return headtext;

        //        }

        //    }//, 'pageLength'
        //]
    });
}



//init
function InitClosing_Periods() {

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
                GetCurrentKeeper();
                filterWarehouseCommands();
                filterImpactCommands();
                filterYearsCommands();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}