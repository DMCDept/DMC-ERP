jQuery(window).ready(
    function () {
        InitReportss();    

        $('#SelectContact').select2({
            dropdownParent: $('#exampleModal')
        });

        $('#inputhiddenChartQID').val('5F010E3B-9E43-4E08-92D4-EE965C6534D9')
    }    
);

//Save
function Reports_Save() {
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
    let event = '';

    let ChartQID

    ChartQID = '5F010E3B-9E43-4E08-92D4-EE965C6534D9'
      argument.push(ChartQID);//iQID   0

    if (iQID === '') {
        argument.push('');//iQID   0
        event = 'Insert';

    }
    else {
        argument.push(ChartQID);//iQIDOld 1

        argument.push(iQID);//iQID   0
        argument.push(iQID);//iQIDOld 1
        event = 'Update';
    }



    let Name = jQuery('#inputName').val();
    argument.push(Name);//iUID    2

    let inputDescription = jQuery('#inputDescription').val();

    argument.push(inputDescription);//inputDescription     5
    
    // خُد نصّ الخيار المختار بدل value
    let inputReportType = jQuery('#inputReportType option:selected').text().trim();
    argument.push(inputReportType); // ReportType

    let inputLayoutType = jQuery('#inputLayoutType option:selected').text().trim();
    argument.push(inputLayoutType); // LayoutType


    let checkboxZeroRows = '';
    if ($("#checkboxZeroRows").is(':checked'))
        checkboxZeroRows = true;
    else
        checkboxZeroRows = false;
    argument.push(checkboxZeroRows);//checkboxZeroRows    16


    let inputCurrencyMode = jQuery('#inputCurrencyMode option:selected').text().trim();
    argument.push(inputCurrencyMode); // CurrencyMode



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (iQID === '') {
        srv = "/iServices/Core/Gld/Reports.asmx/iGld_Reports_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Gld/Reports.asmx/iGLD_Reports_Sp_Upd";
    }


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
                if (iQID === '')
                    Reports_Qry('Search');

                    //ShowNewReportss(response.d);
                else// UpdateReportsRow(argument);
                clearForm();     
                if (event === 'Insert') AlertDissmissalText('Report Saved Successfully!', "Success", "#divReportss", "before");
                else AlertDissmissalText('Report Updated Successfully!', "Success", "#divReportss", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReportss", "before");
            }
        });
}

function Reportss_Delete() {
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

    iQID = $('#inputhiddeniQID').val();
    ChartQID = $('#inputhiddenChartQID').val();

    argument.push(ChartQID);//ChartQID  
    argument.push(iQID);//iQID
    argument.push('');//iQID
    argument.push('');//iQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    
    var srv = "/iServices/Core/Gld/Reports.asmx/iGld_Reports_Sp_Del";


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
              
                    Reports_Qry('Search');
      
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReportss", "before");
            }
        });
    
}

function DeleteReports(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReportss", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var iQID = row["iQID"];
    var ChartQID = row["ChartQID"];
    $('#inputhiddeniQID').val(iQID);
    $('#inputhiddenChartQID').val(ChartQID);

}

//Qry
function Reports_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
      
    $("#ReportsLoad").removeClass(["d-none"]);
    
    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
   // ChartQID ='5F010E3B-9E43-4E08-92D4-EE965C6534D9'
    argument.push('');//ChartQID
    argument.push('');//iQID
   
    //argument.push('');//iAccountQID
    let Top = 'Top ' + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where

    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Reports.asmx/iGld_Reports_Sp_Qry";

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
                ShowReportssResults(response.d);
                ShowReportss(response.d);
                $("#ReportsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReportss", "before");
            }
        });
    
    
}

function ShowReportssResults(result) {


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
        AlertDissmissalText(msg, cls, "#divReportss", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    
    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowReportss(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyReports').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReportss", "before");
        return;
    }
    formLbl = "$('#FormLbl').text('Update');";


    var rownumber = 1;
    let rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {       

        var row = rows.iData[c];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let Description = row["Description"];
        let ReportType = row["ReportType"];
        let LayoutType = row["LayoutType"];
        let IncludeZeroRows = row["IncludeZeroRows"];
        let CurrencyMode = row["CurrencyMode"];
        let iEntry = row["iEntry"];
        let iEntryTime = row["iEntryTime"];
        let iEntrySystem = row["iEntrySystem"];
        let iEntryDevice = row["iEntryDevice"];
        let iModify = row["iModify"];
        let iModifyTime = row["iModifyTime"];
        let iModifySystem = row["iModifySystem"];
        let iModifyDevice = row["iModifyDevice"];



        rowdetails += '<tr class="align-content-center" id="' + iQID +'-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ContactQID_NameField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-JobQID_NameField">' + ReportType + '</td>';

        rowdetails += '<td class="pl-3"><div class="custom-control custom-checkbox text-center">';
        if (IncludeZeroRows === 'True')
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-WorkingField" checked disabled="">';
        else
            rowdetails += '<input type="checkbox" class="custom-control-input" id="' + iQID + '-WorkingField" disabled="">';
        rowdetails += '<label class="custom-control-label" for="' + iQID + '-WorkingField">&nbsp;</label>';
        rowdetails += '</div></td>';

        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Reportss_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Reportss_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';               
                
    }
    $('#tbodyReports').append(rowdetails);     
    
}

//View
function Reportss_View(event, iQID) {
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
    argument.push(iQID);//iQID

    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Reports.asmx/iGld_Reports_Sp_Qry";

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
                    ViewReports(response.d);
                   // ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteReports(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divReportss", "before");
            }
        });


}

function ViewReports(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divReportss", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let ReportType = row["ReportType"];
    let LayoutType = row["LayoutType"];
    let IncludeZeroRows = row["IncludeZeroRows"];
    let CurrencyMode = row["CurrencyMode"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    //let ReportType = row["ReportType"];
    //let LayoutType = row["LayoutType"];
    //let CurrencyMode = row["CurrencyMode"];

    //$('#fileUploadContianer').html('');
    //$("#filesTab").removeClass(["disabled"]);

    //let path = window.location.href.split('/');
    //let ReferenceModule = path[path.length - 2] + '-' + path[path.length - 1];
    //let cred = jQuery('#inputhiddenCredential').val().replaceAll('"', "|");

    //let uploadIfame = `<iframe src="/iComponents/File_Upload?parmams=ReferenceName:|${Name}|,ReferenceModule:|${ReferenceModule}|,SourceQID1:|${iQID}|,SourceQID2:null,SourceQID3:null,SourceSID:null,SourceID:null,iAccountQID:|${iAccountQID}|&cred=${cred}&ReferenceDate=${iEntryTime}"
    //                        width="100%" height="750px"
    //                    ></iframe>`;
    //$('#fileUploadContianer').append(uploadIfame);
    
    //let EmptyLbl = 'This Field Is Empty';

    $('#inputhiddeniQID').val(iQID);
    $('#iQID').val(iQID);
    $('#inputName').val(Name);
    $('#inputDescription').val(Description);
    //$('#inputReportType').val(ReportType);
    //$('#inputLayoutType').val(LayoutType);
    //$('#inputCurrencyMode').val(CurrencyMode);

    
$('#inputReportType').val(ReportType || "");
$('#inputLayoutType').val(LayoutType || "");
$('#inputCurrencyMode').val(CurrencyMode || "");

    if (IncludeZeroRows === true || IncludeZeroRows === 'True')
        $("#checkboxZeroRows").prop("checked", true);
    else
        $("#checkboxZeroRows").prop("checked", false);


    //systemtab
    jQuery('#labeliQID').text(iQID);


    //trackingtab
   // jQuery('#labeliAccountQID').text(iAccountQID);
    jQuery('#labeliEntry').text(iEntry);
    jQuery('#labeliEntryTime').text(iEntryTime);
    jQuery('#labeliEntrySystem').text(iEntrySystem);
    jQuery('#labeliEntryDevice').text(iEntryDevice);
    jQuery('#labeliModify').text(iModify);
    jQuery('#labeliModifyTime').text(iModifyTime);
    jQuery('#labeliModifySystem').text(iModifySystem);
    jQuery('#labeliModifyDevice').text(iModifyDevice);

    Entry_Analytical_Qry();

}


//Clear
function clearForm() {
    $('#fileUploadContianer').html('');
    $("#filesTab").addClass(["disabled"]);

    $("#checkboxZeroRows").prop("checked", false);
    jQuery('#inputName').val("");
    jQuery('#inputDescription').val("");
    //jQuery('#inputReportType').val("");
    //jQuery('#inputLayoutType').val("");
    $('#inputReportType').prop('selectedIndex', 0).trigger('change');
    $('#inputLayoutType').prop('selectedIndex', 0).trigger('change');
    $('#inputCurrencyMode').prop('selectedIndex', 0).trigger('change');
   // jQuery('#inputCurrencyMode').val("");
 

    $('#inputhiddeniQID').val('');
}

//init
function InitReportss() {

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
               // Reports_Qry('load');
               initselect();
                $("#checkboxWorking").prop("checked", true);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function initselect() {
    Reports_Qry('Search');
   // selectJobCommands();
   // selectLocationCommands();
   // selectDepartmentCommands();
   // selectCurrencyCommands();
   // selectClassCommands();
   // selectCategoryCommands();
   // selectDivisionCommands();
   // selectSectorCommands();
   // selectSectionCommands();
    // selectGroupCommands();
    Analyticals_Qry();
    Currencies_Qry();
    Account_Qry();

}



function Analyticals_Qry() {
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
               ShowAnalyticals(response.d);
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    $('#selectAnalyticals').html('');
    $('#selectAnalyticals').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticals').append(optionAnalyticals);

    }
}

$("#selectAnalyticals").change(function () {
    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID))
        $('#selectAnalyticalUnits').prop('disabled', true);
    else
        $('#selectAnalyticalUnits').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID);
});
function Analytical_Units_Qry(AnalyticalQID) {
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
    if (faltyValue(AnalyticalQID))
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
              
                    ShowAnalyticalUnits(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowAnalyticalUnits(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    $('#selectAnalyticalUnits').html('');
    $('#selectAnalyticalUnits').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalUnits').append(optionAnalyticalUnits);

    }
}


function Currencies_Qry() {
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
                ShowCurrencies(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function ShowCurrencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }
    $('#selectCurrancy').html('');
    $('#selectCurrancy').append('<option value="">Select</option>');

    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrancy').append(optionCurrancy);


    }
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
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });

}

function ShowAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    $('#selectAccountDebit').html('');
    $('#selectAccountDebit').append('<option value="">Select</option>');



    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Name = row.Name;
        var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

        $('#selectAccountDebit').append(op);
    }

    $('#selectAccountDebit').val($('#selectAccountDebit option:first').val()).trigger('change');

}


function Entry_Analytical_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    iQID = $('#inputhiddeniQID').val()
    ChartQID = $('#inputhiddenChartQID').val()
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//EntryQID
    argument.push('');//AnalyticalQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Report_Sections.asmx/iGld_Report_Sections_Sp_Qry";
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

                ShowEntriesAnalytical(response.d);
                jQuery('#divShowProgress').remove();

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowEntriesAnalytical(result) {
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var ReportQID = row["ReportQID"];
        var SectionQID = row["SectionQID"];
        var SortOrder = row["SortOrder"];
        var Name = row["Name"];
        var Description = row["Description"];
        var AccountQID = row["AccountQID"];
        var CurrencyQID = row["CurrencyQID"];
        var Exchange = row["Exchange"];
        var ExchangeValue = row["ExchangeValue"];
        var AnalyticalQID = row["AnalyticalQID"];
        var AUnitQID = row["AUnitQID"];
        var BankAccountQID = row["BankAccountQID"];
        var GroupQID = row["GroupQID"];
        var Method = row["Method"];
        var Formula = row["Formula"];
        var Impact = row["Impact"];
        var iAccountQID = row["iAccountQID"];
        var iEntry = row["iEntry"];
        var iEntryTime = row["iEntryTime"];
        var iEntrySystem = row["iEntrySystem"];
        var iEntryDevice = row["iEntryDevice"];
        var iModify = row["iModify"];
        var iModifyTime = row["iModifyTime"];
        var iModifySystem = row["iModifySystem"];
        var iModifyDevice = row["iModifyDevice"];


        htmlrow += '<tr style="color:#9933ff" id="trEntryAnalytical_' + SectionQID + '">';
        htmlrow += '<td>' + SortOrder + '</td>';
        htmlrow += '<td>' + Name + '</td>';
        htmlrow += '<td>' + Description + '</td>';
        htmlrow += '<td class="text-center">';
        //table row Controls
        htmlrow += '<button type="button" name="' + ReportQID + ';' + SectionQID + '" onclick="DeletEntrieAnalytical(this.name)" class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" ><i class="ti-trash"></i></button>';
        //end table row
        htmlrow += '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntriesAnalytical').html(htmlrow);

}

function Entries_Analytical_Save() {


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
    argument.push(ChartQID);////ChartQID

    let ReportQID = $('#inputhiddeniQID').val();
    argument.push(ReportQID);////ReportQID


    argument.push('');////SectionQID

    let SortOrder = $('#inputSortOrder').val();

    argument.push(SortOrder);////SortOrder


    let NameS = $('#inputNameSection').val();

    argument.push(NameS);////NameS

    let DescriptionS = $('#inputDescriptionSection').val();

    argument.push(DescriptionS);////DescriptionS




    let Account = $('#selectAccountDebit  option:selected').val();//AnalyticalQID
    if (faltyValue(Account))
        argument.push('');
    else
        argument.push(Account);// Account


    let Currancy = $('#selectCurrancy  option:selected').val();//Currancy
    if (faltyValue(Currancy))
        argument.push('');
    else
        argument.push(Currancy);// Account


    let ISExchange = '';
    if ($("#checkboxExchange").is(':checked'))
        ISExchange = true;
    else
        ISExchange = false;
    argument.push(ISExchange);//ISExchange    16



    let ExchangeValue = $('#inputExchangeValue').val();

    argument.push(ExchangeValue);////ExchangeValue




    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (faltyValue(AnalyticalQID))
        argument.push('');
    else
        argument.push(AnalyticalQID);// AnalyticalQID


    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (faltyValue(AUnitQID))
        argument.push('');
    else
        argument.push(AUnitQID);


    argument.push('');////GroupQID


    argument.push('');////BankAccount

  //  let Method = $('#inputMethod').val();

  //  argument.push(Method);////ExchangeValue
    let Method = jQuery('#inputMethod option:selected').text().trim();
    argument.push(Method);

    let Formula = $('#inputFormela').val();

    argument.push(Formula);////ExchangeValue

    let Impact = jQuery('#inputImpact option:selected').text().trim();
    argument.push(Impact); // Impact

    argument.push('');//iAccountQID


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Report_Sections.asmx/iGld_Report_Sections_Sp_Ins";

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
                //ShowEntriesDetail(response.d);
                //ShowEntriesAnalytical(response.d);
                Entry_Analytical_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function DeletEntrieAnalytical(Deleteargument) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argu = Deleteargument.split(';');
    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var ChartQID = $('#inputhiddenChartQID').val();
    var iQID = $('#inputhiddeniQID').val();
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//ReportQID
    let SectionQID = argu[1]
    argument.push(SectionQID);//SectionQID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Report_Sections.asmx/iGld_Report_Sections_Sp_Del";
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
                //checkDeleteEntrie(response.d)
                Entry_Analytical_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}
