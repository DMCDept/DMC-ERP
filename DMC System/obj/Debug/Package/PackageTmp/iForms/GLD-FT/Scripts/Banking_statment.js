jQuery(window).ready(
    function () {
        InitEntries();
    }
);
function InitEntries() {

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
                Accountnts_Check_Qry();
                initCurrentChart();
                initChartCommands();
                // Currencies_Qry();
                //Entries_Detail_Qry();

                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}


function Entries_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    $("#EntryLoad").removeClass(["d-none"]);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID

    let AccountQID = $('#selectAccountLedger').val()//AccountQID
    if (AccountQID === null || AccountQID === "undefined" || AccountQID === 'Select') {
        AccountQID = $('#inputhiddenAccountLedger').val();
        argument.push(AccountQID);
    }
    else { argument.push(AccountQID); }


    let CurrencyQID = $('#selectCurancyLedger  option:selected').val()//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(CurrencyQID);

    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID

    let Datefrom = $('#inputDatefromLedger').val()
    //let DatefromSplit = $('#inputDatefromLedger').val().split('/');//Where
    //let currentDatefrom = DatefromSplit[0] + '/' + DatefromSplit[1] + '/' + DatefromSplit[2];
    if (Datefrom != null && Datefrom != "undefined" && Datefrom != '' && Datefrom != "undefined//undefined")
        argument.push(Datefrom);//FromDate
    else
        argument.push('');//FromDate


    let Dateto = $('#inputDateToLedger').val();//Where
    // let currentDateTo = DatetoSplit[0] + '/' + DatetoSplit[1] + '/' + DatetoSplit[2];
    if (Dateto != null && Dateto != "undefined" && Dateto != '' && Dateto != "undefined//undefined")
        argument.push(Dateto);//ToDate
    else
        argument.push('');//ToDate


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Ledger_Entries_Sp_Qry";
    ShowProgressSmall("#divEntryDetail");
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
                $("#EntryLoad").addClass(["d-none"]);
                ShowEntries(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowEntries(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    //jQuery('#tbodyEntries_detail').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    var row = rows.iData;
    $('#file_export').dataTable({
        destroy: true,
        data: row,
        sort: false,
        scrollY: "400px",
        pageLength: 100,
        lengthMenu: [[100, 150, 200, -1], ['100 rows', '150 rows', '200 rows', 'Show all']],
        columns: [
            {
                'data': 'EntryQID_iUID',
                render: function (data, type, row) {
                    let EntryQID = row.EntryQID;
                    let ChartQID = row.ChartQID;
                    return `<a class="text-info"  data-toggle="modal" data-target=".bs-showDetail-modal-lg" name="${ChartQID},${EntryQID}" onclick="Entries_Detail_Qry(this.name);">${data}</a>`;
                }
            },
            { 'data': 'Date' },
            { 'data': 'DebitValue' },
            { 'data': 'CreditValue' },
            { 'data': 'Balance' },
            { 'data': 'LocalBalance' },
            { 'data': 'BalanceImpact' },
            { 'data': 'LocalBalanceImpact' },
            { 'data': 'Description' },
            //EntryQID_SystemDescription

        ],
        drawCallback: function () {
            var api = this.api();
            $(api.column(2).footer()).attr('name', "Total").html(
                api.column(2).data().sum().toLocaleString()
            );
            $(api.column(3).footer()).attr('name', "Total").html(
                api.column(3).data().sum().toLocaleString()
            );
            $(api.column(4).footer()).html(
                api.column(4).data().sum().toLocaleString()
            );
            $(api.column(5).footer()).html(
                api.column(5).data().sum().toLocaleString()
            );
        },
        dom: 'Bfrtip',
        buttons: [
            //'copy', 'csv', 'excel', {
            //    'extend': 'pdfHtml5'
            //}, 'print', 'pageLength'

            { extend: 'copy', footer: true },
            { extend: 'excel', footer: true },
            { extend: 'csv', footer: true },
            { extend: 'pdf', footer: true },
            { extend: 'print', footer: true },
            { extend: 'pageLength', footer: true }
        ],
        select: {
            style: 'single'
        }
    });

}

/////////////selects///////////////
function Account_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountLedger").removeClass(["d-none"]);

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    var argument = [];
    //let ChartQID = $('#inputhiddenChartQID').val();
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order by iuid');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Bank_Accounts.asmx/iGld_Bank_Accounts_Qry";
    //ShowProgressSmall("#divselectCurrancy");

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
                jQuery('#loadAccountLedger').addClass(["d-none"]);
                //ShowAccountDebit(response.d);
                //ShowAccountCredit(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
function ShowAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAccountLedger').html('');
    $('#selectAccountLedger').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID
        var iUID = row.iUID;
        var Bank = row.Bank;
        var iAccountQID = row.iAccountQID;
        var op = '<option value="' + iQID + ',' + Bank + ',' + iAccountQID+ '">' + iUID + '-' + Bank + '</option>';

        $('#selectAccountLedger').append(op);
    }
    $('#inputhiddenAccountLedger').val(iQID);


}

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
//                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
//            }
//        });

//}
//function ShowCurrencies(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divPreloader", "after");
//        return;
//    }
//    $('#selectCurancyLedger').html('');
//    $('#selectCurancyLedger').append('<option>Select</option>');
//    for (i = 0; i < rows.iData.length; ++i) {

//        var row = rows.iData[i];
//        var Name = row.Name;
//        var iQID = row.iQID;
//        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

//        $('#selectCurancyLedger').append(optionCurrancy);

//    }
//}
function Accountnts_Check_Qry() {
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
    argument.push('');//ContactQID
    //argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('true');//Current Accountant
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
                // $('#inputhiddenAccountents').val(response.d);
                GetAccountants(response.d);
                Accountnts_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function GetAccountants(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    //var rowuser = CurrentAccountant.iData[0];
    var iQID = row["iQID"];
    var Name = row["ContactQID_Name"];

    let CurrentAccountantQID = $('#inputhiddenAccountentsQID').val();
    let CurrentAccountantName = $('#inputhiddenAccountentsName').val();

    if (CurrentAccountantQID === '')
        $('#inputhiddenAccountentsQID').val(iQID);

    if (CurrentAccountantName === '')
        $('#inputhiddenAccountentsName').val(Name);
}

/////////////Charts///////////////
function ChangeChartOnChange(ChartQID) {
    $('#inputhiddenChartQID').val(ChartQID);
    Account_Qry();
    //Entries_Detail_Qry();
}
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
    argument.push('');//Order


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
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function initCharts(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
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
        let chartLbl = "jQuery('#aChartsModal').text('" + ChartName + "');";
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + chartLbl + 'ChangeChartOnChange(this.name);">' + ChartName + '</button>\n';
        chartData += '</div>\n';

    }
    jQuery('#chartOptions').append(chartData);

}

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
    argument.push('IsActive = 1');//Where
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
                Account_Qry();
                $("#loadCharts").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divPreloader", "after");
            }
        });
}
function getChart(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "before");
        return;
    }


    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let ChartName = row["Name"];

        jQuery('#aChartsModal').text(ChartName);
        $('#inputhiddenChartQID').val(iQID);
    }
}

/////////////Endselects///////////////
function Accountnts_Qry() {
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
    argument.push('');//ContactQID
    //argument.push('');//iAccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//Current Accountant


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
                ShowAccountants(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowAccountants(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAccountnt').html('');
    $('#selectAccountnt').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.ContactQID_Name;
        var iQID = row.iQID;
        var op = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAccountnt').append(op);
    }

}

//Details
function Entries_Detail_Qry(argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    jQuery('#DetailLoad').removeClass('d-none');

    var Argus = argu.split(',', 2);
    let ChartQID = Argus[0];
    let EntryQID = Argus[1];

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(EntryQID);//EntryQID
    argument.push('');//DetailID
    argument.push('');//YearQID
    argument.push('');//PeriodQID

    argument.push('');//CurrencyQID
    argument.push('');//AccountantQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//SourceDetailID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Qry";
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
                jQuery('#DetailLoad').addClass('d-none');
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divEntries", "before");
                jQuery('#divShowProgress').remove();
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


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var EntryQID = row["EntryQID"];
        var DetailID = row["DetailID"];
        var Value = row["Value"];
        var Impact = row["Impact"];
        var LocalValue = row["LocalValue"];
        var Description = row["Description"];
        var AccountQID_Name = row["AccountQID_Name"];
        var AccountQID_iUID = row["AccountQID_iUID"];
        var DebitValue = row["DebitValue"];
        var CraidetValue = row["CraidetValue"];

        htmlrow += '<tr id="trEntrieDetail_' + DetailID + '">';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + AccountQID_iUID + '</td>';
        htmlrow += '<td>' + AccountQID_Name + '</td>';
        htmlrow += '<td>' + Description + '</td>';
        htmlrow += '<td>' + LocalValue + '</td>';
        htmlrow += '<td>' + DebitValue + '</td>';
        htmlrow += '<td>' + CraidetValue + '</td>';
        htmlrow += '</tr>';
    }

    jQuery('#tbodyEntries_detail').html(htmlrow);

}

/////upload///

//Attachment
let ArchiveFiles = [];

$('#archiveFiles').on('change', function () {

    $('#addFilesLbl').addClass('d-none');
    ArchiveFiles = Object.values($("#archiveFiles").get(0).files);
    let lbl = '';
    for (let i = 0; i < ArchiveFiles.length; i++) {
        let file = ArchiveFiles[i];
        //addNewFile(file);

        if (lbl !== '')
            lbl += ', ';

        lbl += file.name;
    }

    $('#archiveFilesLbl').html(`${lbl.substring(0, 60)}...`);

});

function UploadSingleAttachment() {

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);


    let data = new FormData();
    data.append("H", cred.h);
    data.append("M", cred.m);
    data.append("U", cred.u);

    //$("#uploadingLbl").removeClass(["d-none"]);

    //let ReferenceModule = $('#inputhiddenReferenceModule').val();
    //let ReferenceID = $('#inputhiddenReferenceID').val();
    //let ReferenceDate = $('#inputhiddenReferenceDate').val();
    //let SourceQID1 = $('#inputhiddenSourceQID1').val();
    //let SourceQID2 = $('#inputhiddenSourceQID2').val();
    //let SourceQID3 = $('#inputhiddenSourceQID3').val();
    //let SourceSID = $('#inputhiddenSourceSID').val();
    //let SourceID = $('#inputhiddenSourceID').val();

    //data.append("ReferenceModule", ReferenceModule);
    //data.append("ReferenceID", ReferenceID);
    //data.append("ReferenceDate", ReferenceDate);
    //data.append("SourceQID1", SourceQID1);
    //data.append("SourceQID2", SourceQID2);
    //data.append("SourceQID3", SourceQID3);
    //data.append("SourceSID", SourceSID);
    //data.append("SourceID", SourceID);

    //let iAccountQID = $('#inputhiddeniAccountQID').val();
    //if (iAccountQID === "")
    //    return;

    //
    let ChartQID = $('#inputhiddenChartQID').val();
    data.append("ChartQID", ChartQID);

    let BankAccountQID = $('#selectAccountLedger').val()//AccountQID
    var SPLI = BankAccountQID.split(',');
    var iQID = SPLI[0];
    //alert(ChartQID);
    var Bank = SPLI[1];
    var iAccountQID = SPLI[2];
    if (BankAccountQID === null || BankAccountQID === "undefined" || BankAccountQID === 'Select') {
        data.append("BankAccountQID", '');
        data.append("Bank", '');
        data.append("iAccountQID",'')
    }
    else {
        data.append("BankAccountQID", iQID);
        data.append("Bank", Bank);
        data.append("iAccountQID", iAccountQID)
    }

    let CurrentAccountantQID = $('#inputhiddenAccountentsQID').val();
    data.append("AccountantQID", CurrentAccountantQID);


    let ArchiveFiles = Object.values($("#archiveFiles").get(0).files);
    let n = ArchiveFiles.length;

    if (n.length === 0)
        return;
    for (var i = 0; i < n; i++) {
        data.append("UploadAttachment", ArchiveFiles[i]);
    }

    //let fileName = $('#archiveFile' + fileID).val();
    //let fileIndex = ArchiveFiles.findIndex((item) => item.name === fileName);
    //let file = ArchiveFiles.find((item) => item.name === fileName);



    let srv = "/iServices/Core/Gld/LG/attatch.asmx/UploadAttachment";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Attachments has been uploaded successfully.");
               // Show_Bank_File_Details(response.d);
                //ArchiveFiles.splice(fileIndex, 1);
                //SeletedFiles.splice(fileIndex, 1);
                /*jQuery(`#uploadBtn-${fileID}`).attr("disabled", "true");*/
                //$("#uploadingLbl").addClass(["d-none"]);
                //listUploadedNewFiles(SourceQID1, SourceQID2, SourceQID3, SourceSID);
            },
            failure: function (response) {
                alert("Failed: " + response.d);
            }
        });

}

//function Show_Bank_File_Details(result){

//    var rows = jQuery.parseJSON(result);


//    var msg = rows.iMessage;
//    var cls = rows.iClass;
//    //var Policy = jQuery('#divPoliciesPanel').html();
//    //jQuery('#divPolicies').html('');


//    //jQuery('#tbodyEntries_detail').html('');

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divPreloader", "after");
//        return;
//    }


//    var row = rows.iData;
//    $('#file_export').dataTable({
//        destroy: true,
//        data: row,
//        sort: false,
//        scrollY: "400px",
//        pageLength: 100,
//        lengthMenu: [[100, 150, 200, -1], ['100 rows', '150 rows', '200 rows', 'Show all']],
//        columns: [
//            //{
//            //    'data': 'EntryQID_iUID',
//            //    render: function (data, type, row) {
//            //        let EntryQID = row.EntryQID;
//            //        let ChartQID = row.ChartQID;
//            //        return `<a class="text-info"  data-toggle="modal" data-target=".bs-showDetail-modal-lg" name="${ChartQID},${EntryQID}" onclick="Entries_Detail_Qry(this.name);">${data}</a>`;
//            //    }
//            //},
//            { 'data': 'DetailID' },
//            { 'data': 'Status' },
//            { 'data': 'Message' },
//            { 'data': 'EntryDate' },
//            { 'data': 'Impact' },
//            { 'data': 'LocalValue' },
//            { 'data': 'AccountiUID' },
//            { 'data': 'AccountQID_Name' },
//            { 'data': 'CurrencyiUID' },
//            { 'data': 'Description' },

            
//            //EntryQID_SystemDescription
//        ],
       
//        dom: 'Bfrtip',
//        buttons: [
//            //'copy', 'csv', 'excel', {
//            //    'extend': 'pdfHtml5'
//            //}, 'print', 'pageLength'

//            { extend: 'copy', footer: true },
//            { extend: 'excel', footer: true },
//            { extend: 'csv', footer: true },
//            { extend: 'pdf', footer: true },
//            { extend: 'print', footer: true },
//            { extend: 'pageLength', footer: true }
//        ],
//        select: {
//            style: 'single'
//        }
//    });


//}

//function UploadAttachment() {

//    var cred;

//    cred = jQuery('#inputhiddenCredential').val();

//    cred = JSON.parse(cred);

//    let data = new FormData();
//    data.append("H", cred.h);
//    data.append("M", cred.m);
//    data.append("U", cred.u);

//    let ObjectQID = $('#inputhiddeniQID').val();
//    let iAccountQID = $('#inputiAccountQID').val();
//    if (ObjectQID === "")
//        return;

//    data.append("ObjectQID", ObjectQID);

//    if (iAccountQID === "")
//        return;

//    data.append("iAccountQID", iAccountQID);

//    let files = $("#inputAttachment").get(0).files;
//    let n = $("#inputAttachment").get(0).files.length;

//    if (files.length === 0)
//        return;

//    for (var i = 0; i < n; i++) {
//        data.append("UploadAttachment", files[i]);
//    }

//    let srv = "/iServices/Core/HrO/Objects.asmx/UploadAttachment";

//    $.ajax(
//        {
//            type: "POST",
//            url: srv,
//            data: data,
//            //contentType: "application/json; charset=utf-8",
//            //dataType: "json",
//            processData: false,
//            contentType: false,
//            //async: "true",
//            //cache: "false",
//            success: function (response) {
//                alert("Attachment has been uploaded successfully.");
//            },
//            failure: function (response) {
//                alert("Failed: " + response.d);
//            }
//        });
//}