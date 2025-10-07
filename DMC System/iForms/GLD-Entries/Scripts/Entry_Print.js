

jQuery(window).ready(
    function () {
       
        InitEntriesPrint();
       
    }
);

function EntriesPrint_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //let argu = arg.split(';');
    //let ChartQID = argu[0];
    //let iQID = argu[1];

    var hashes = window.location.href;
    var argu = hashes.split('/');
    var ChartQID = argu[5];
    //alert(ChartQID);
    var iQID = argu[6];
    //alert(iQID);



    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//AccountantQID
    argument.push('');//ByAccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AccountQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('GETDATE() between [FromDate] and [ToDate] and iAccountQID = \'C56CBFB8-80EA-470F-8F52-A5FBFE296DB6\'');//argumentyear
    argument.push('GETDATE() between[FromDate] and[ToDate] and iAccountQID = \'C56CBFB8-80EA-470F-8F52-A5FBFE296DB6\'');//argumentperiods


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";
   // ShowProgressSmall("#divtableEntries");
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

                ShowEntriesPrint(response.d);
                Entries_DetailPrint_Qry(ChartQID, iQID);
                Entry_AnalyticalPrint_Qry(ChartQID, iQID);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowEntriesPrint(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    //jQuery('#tableEntries tbody').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    //var NumberOfTable = rows.NoOfRecord;
    //var NumberOfsearch = rows.ResultNoOfRecord;
    //var NumberOfGrid = rows.NoOfRecordGrid;
    //var AccountName = rows.iAccountName;
    //var AccountName = rows.iAccountName;
    //jQuery('#h4AccountName').html(AccountName);

    //var rowd = rows.iPeriod[0];
    //var Name = rowd.Name;
    //jQuery('#pYear').html(Name);

    //var rowy = rows.iYEAR[0];
    //var name = rowy.Name;
    //jQuery('#pPeriod').html(name);

    var row = rows.iData[0];

    var ChartQID = row.ChartQID;
    var iQID = row.iQID;
    var iUID = row.iUID;
    var YearQID = row.YearQID;
    var PeriodQID = row.PeriodQID;
    var Date = row.Date;
    var Description = row.Description;
    var SystemDescription = row.SystemDescription;
    var AccountantQID = row.AccountantQID;
    var ByAccountantQID = row.ByAccountantQID;
    var IsConfirmeds = row.IsConfirmed;
    var CurrencyQID = row.CurrencyQID;
    var AccountQID = row.AccountQID;
    var AnalyticalQID = row.AnalyticalQID;
    var AUnitQID = row.AUnitQID;
    var BankAccountQID = row.BankAccountQID;
    var ClassQID = row.ClassQID;
    var CategoryQID = row.CategoryQID;
    var TotalDebit = row.TotalDebit;
    var TotalCredit = row.TotalCredit;
    var ValueDiff = row.ValueDiff;
    var IsClosed = row.IsClosed;
    var iAccountQID = row.iAccountQID;
    var iEntry = row.iEntry;
    var iEntryTime = row.iEntryTime;
    var iEntrySystem = row.iEntrySystem;
    var iEntryDevice = row.iEntryDevice;
    var iModify = row.iModify;
    var iModifyTime = row.iModifyTime;
    var iModifySystem = row.iModifySystem;
    var iModifyDevice = row.iModifyDevice;
    var ChartQID_Name = row.ChartQID_Name;
    var CategoryQID_Name = row.CategoryQID_Name;
    var ClassQID_Name = row.ClassQID_Name;
    var AccountantQID_Note = row.AccountantQID_Note;
    var ByAccountantQID_Note = row.ByAccountantQID_Note;
    var YearQID_Name = row.YearQID_Name;
    var PeriodQID_Name = row.PeriodQID_Name;
    var AccountQID_Name = row.AccountQID_Name;
    var iAccountQID_Name = row.iAccountQID_Name;
    var CurrencyQID_Name = row.CurrencyQID_Name;
    var AnalyticalQID_Name = row.AnalyticalQID_Name;
    var AUnitQID_Name = row.AUnitQID_Name;

    jQuery('#pAnalatical').html('<b>Analatical:</b>'+AnalyticalQID_Name);

    jQuery('#pAunit').html('<b>Aunit:</b>' +AUnitQID_Name);

    jQuery('#h3Compny').html(iAccountQID_Name);

    jQuery('#pEntriesDate').html('<b> Date :</b>' +Date);

    jQuery('#pSystemDescription').html(SystemDescription);

    jQuery('#span_iUID').html(iUID);

    jQuery('#pDiff').html('<b>Diff:</b>' + ValueDiff);

    //var x = tafqeet(TotalCredit); //خمسمائة

    jQuery('#pTotalCredit').html('<b>Total Credit :</b>' + TotalCredit);//html(TotalCredit);

    jQuery('#pTotalDibt').html('<b>Total Dibt :</b>' +TotalDebit);

    jQuery('#pISConfirmed').html('<b>Confirm:</b>' +IsConfirmeds);

    jQuery('#pYear').html('<b>Year:</b>' +YearQID_Name);

    jQuery('#pPeriod').html('<b>period:</b>' + PeriodQID_Name);
    jQuery('#h4AcountantName').html('<b>Accountant Name :</b>' + iEntry);

    jQuery('#pEntries_Description').html(Description);
    jQuery('#pEntries_Description').html(Description);


    //AccountntsPrint_Qry(AccountantQID);
   // Accountants_Check_Qry ();
}


function Entries_DetailPrint_Qry(ChartQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //let argu = arg.split(';');
    //let ChartQID = argu[0];
    //let iQID = argu[1];


    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//EntryQID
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
    //ShowProgressSmall("#divEntries_detail");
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

                ShowEntriesDetailPrint(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowEntriesDetailPrint(result) {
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


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var EntryQID = row["EntryQID"];
        var DetailID = row["DetailID"];
        var Value = row["Value"];
        var Impact = row["Impact"];
        var Description = row["Description"];
        var ExchangeValue = row["ExchangeValue"];
        var AccountQID_Name = row["AccountQID_Name"];
        var AnalyticalQID_Name = row["AnalyticalQID_Name"];
        var AUnitQID_Name = row["AUnitQID_Name"];
        var AccountQID_iUID = row["AccountQID_iUID"];
        var DebitValue = row["DebitValue"];
        var DebitLocalBalance = row["DebitLocalValue"];
        var CraidetValue = row["CraidetValue"];
        var CraidetLocalValue = row["CraidetLocalValue"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];

        let checkAccountantQID = $('#inputhiddenAccountentsQID').val();
        let IsConfirmedD = jQuery('#labelisConfirm').html();
        let ByAccountantQID = jQuery('#labelByAccountant').html();
        let AccountantQID = jQuery('#labelAccountant').html();
      

            htmlrow += '<tr>';
            htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td><p>' + AccountQID_iUID + '</p><p>' + AccountQID_Name + '</p><p>' + Description + '</p></td>';
        htmlrow += '<td><p>' + AnalyticalQID_Name + "</p><p>" + AUnitQID_Name +'</p></td>';
            
            htmlrow += '<td>' + DebitValue + '</td>';
        htmlrow += '<td>' + CraidetValue + '</td>';
        htmlrow += '<td id="thRateValue">' + ExchangeValue + '</td>';
        htmlrow += '<td id="thDebitLValue">' + DebitLocalBalance + '</td>';
        htmlrow += '<td id="thCreditLValue">' + CraidetLocalValue + '</td>';
        htmlrow += '<td id="thCurrency">' + CurrencyQID_Name + '</td>';
            htmlrow += '</tr>';

    }

    jQuery('#tbodyEntriesDetail_Print').html(htmlrow);


}

//function ShowFesicalYear(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divPreloader", "after");
//        return;
//    }
//    var row = rows.iPeriod[0];
//    var Name = row.Name;
//    jQuery('#pYear').html(Name);
//}
//function ShowFesicalPeriods(result) {


//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divPreloader", "after");
//        return;
//    }



//    var row = rows.iYEAR[0];
//    var name = row.Name;

//    jQuery('#pPeriod').html(name);
//}

function Entry_AnalyticalPrint_Qry(ChartQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //let argu = arg.split(';');
    //let ChartQID = argu[0];
    //let iQID = argu[1];

    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//EntryQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Analytical.asmx/iGld_Entry_Analytical_Qry";
    //ShowProgressSmall("#divEntries_detail");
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

                ShowEntriesAnalyticalPrint(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowEntriesAnalyticalPrint(result) {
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


    var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        //var ChartQID = row["ChartQID"];
        //var iQID = row["iQID"];
        //var Date = row["Date"];
        var AnalyticalName = row["AnalyticalQID_Name"];
        var AUnitName = row["AUnitQID_Name"];

        htmlrow += '<tr>';
        htmlrow += '<td>' + (i + 1) + '</td>';
        htmlrow += '<td>' + AnalyticalName + '</td>';
        htmlrow += '<td>' + AUnitName + '</td>';
        htmlrow += '</tr>';

    }

    jQuery('#tbodyEntriesAnalyticalPrint').html(htmlrow);
    //jQuery('#selectAnalyticals').html('Select');
    //jQuery('#selectAnalyticalUnits').html('Select');
    //Analyticals_Qry('detail');
    //jQuery('#atotalnumberTable').html(NumberOfTable);
    //jQuery('#atotalnumbersearch').html(NumberOfsearch); +

    // jQuery('#spantotalnumberGrid').html(NumberOfGrid);
    //jQuery('#h4AccountName').html(AccountName);

}

//function AccountntsPrint_Qry(AccountantQID) {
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

//    argument.push(AccountantQID);//iQID
//    argument.push('');//ContactQID
//    //argument.push('');//iAccountQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order
//    argument.push('');//Current Accountant


//    var data = { Credential: arr, Data: argument };
//    var datastr = JSON.stringify(data);
//    var srv = "/iServices/Core/Gld/Accountants.asmx/iGld_Accountants_Qry";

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
//                ShowAccountantsPrint(response.d);
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
//            }
//        });

//}
//function ShowAccountantsPrint(result) {

//    var rows = jQuery.parseJSON(result);

//    var msg = rows.iMessage;
//    var cls = rows.iClass;

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divPreloader", "after");
//        return;
//    }

//        var row = rows.iData[0];
//        var Name = row.ContactQID_Name;
//    jQuery('#h4AcountantName').html('<b>Accountant Name :</b>' + Name);
//}

function Accountants_Check_Qry() {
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
                GetAccountants(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divEntries", "before");
            }
        });

}

function GetAccountants(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divEntries", "before");
        return;
    }

    if (rows.iData.length === 0) {
        $('#AuthorizationModal').modal('show');
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);
    let iQID = row["iQID"];
    let Name = row["ContactQID_Name"];
    let iAccountQID = row["iAccountQID"];

    let CurrentAccountantQID = $('#inputhiddenAccountantsQID').val();
    let CurrentAccountantName = $('#inputhiddenAccountantsName').val();

    jQuery('#h4AcountantName').html('<b>Accountant Name :</b>' + CurrentAccountantName);

    //$('#inputhiddeniAccountQID').val(iAccountQID);


    //if (CurrentAccountantQID === '') {
    //    $('#inputhiddenAccountantsQID').val(iQID);
    //}

    //if (CurrentAccountantName === '') {
    //    $('#inputhiddenAccountantsName').val(Name);
    //}
    //Entries_Qry();
}



function InitEntriesPrint() {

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
                EntriesPrint_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}


function ShowfinancialColumns() {
 
    let check = $('#checkboxShowFinancial').prop('checked');

    if (!check) {
        $("#tableEntryDetails").find("#thRateValue").hide();
        $("#tableEntryDetails").find("thDebitLValue").hide();
        $("#tableEntryDetails").find("#thCreditLValue").hide();
        $("#tableEntryDetails").find("#thCurrency").hide();
    }
    else {
        $("#tableEntryDetails").find("#thRateValue").toggle();
        $("#tableEntryDetails").find("#thDebitLValue").toggle();
        $("#tableEntryDetails").find("#thCreditLValue").toggle();
        $("#tableEntryDetails").find("#thCurrency").toggle();
    }
}
