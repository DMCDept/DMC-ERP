

jQuery(window).ready(
    function () {
       
        InitEntriesPrint();
       
    }
);

function EntriesPrint_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    let arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //let argu = arg.split(';');
    //let ChartQID = argu[0];
    //let iQID = argu[1];

    let hashes = window.location.href;
    let argu = hashes.split('/');
    let ChartQID = argu[5];
    //let Register = argu[6];
    let iQID = argu[6];
    //alert(iQID);


    if (iQID === undefined || iQID === '')
        return;

    let argument = [];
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


    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entries.asmx/iGld_Entries_Qry";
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
                //Entry_AnalyticalPrint_Qry(ChartQID, iQID);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowEntriesPrint(result) {
    let rows = jQuery.parseJSON(result);


    let msg = rows.iMessage;
    let cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let row = rows.iData[0];

    //let ChartQID = row.ChartQID;
    //let iQID = row.iQID;
    //let iUID = row.iUID;
    //let YearQID = row.YearQID;
    //let PeriodQID = row.PeriodQID;
    let Date = row.Date;
    //let Description = row.Description;
    let SystemDescription = row.SystemDescription;
    //let AccountantQID = row.AccountantQID;
    //let ByAccountantQID = row.ByAccountantQID;
    //let IsConfirmeds = row.IsConfirmed;
    //let CurrencyQID = row.CurrencyQID;
    //let AccountQID = row.AccountQID;
    //let AnalyticalQID = row.AnalyticalQID;
    //let AUnitQID = row.AUnitQID;
    //let BankAccountQID = row.BankAccountQID;
    //let ClassQID = row.ClassQID;
    //let CategoryQID = row.CategoryQID;
    let TotalDebit = row.TotalDebit;
    let TotalCredit = row.TotalCredit;
    //let ValueDiff = row.ValueDiff;
    //let IsClosed = row.IsClosed;
    //let iAccountQID = row.iAccountQID;
    //let iEntry = row.iEntry;
    //let iEntryTime = row.iEntryTime;
    //let iEntrySystem = row.iEntrySystem;
    //let iEntryDevice = row.iEntryDevice;
    //let iModify = row.iModify;
    //let iModifyTime = row.iModifyTime;
    //let iModifySystem = row.iModifySystem;
    //let iModifyDevice = row.iModifyDevice;
    //let ChartQID_Name = row.ChartQID_Name;
    //let CategoryQID_Name = row.CategoryQID_Name;
    //let ClassQID_Name = row.ClassQID_Name;
    //let AccountantQID_Note = row.AccountantQID_Note;
    //let ByAccountantQID_Note = row.ByAccountantQID_Note;
    //let YearQID_Name = row.YearQID_Name;
    //let PeriodQID_Name = row.PeriodQID_Name;
   // let AccountQID_iUID = row.AccountQID_iUID;
    let AccountQID_Name = row.AccountQID_Name;
    let iAccountQID_Name = row.iAccountQID_Name;
    let TextAmount = row.TextAmount;
    //let CurrencyQID_Name = row.CurrencyQID_Name;
    //let AnalyticalQID_Name = row.AnalyticalQID_Name;
    //let AUnitQID_Name = row.AUnitQID_Name;
    jQuery('#span_TotalValue_tafqet').html(TextAmount);
 
    jQuery('#AccountQID_receipt_id').html(SystemDescription);

    if ($('#inputhiddenImpact').val() === 'C')
        jQuery('#span_AccountQID_iUID').text('withdrawals receipt');
    else 
        jQuery('#span_AccountQID_iUID').text('Deposit receipt');

    jQuery('#span_AccountQID_Name').html(AccountQID_Name);

    if ($('#inputhiddenImpact').val() === 'C')
        jQuery('#span_TotalValue').html(TotalCredit);
    if ($('#inputhiddenImpact').val() === 'D')
        jQuery('#span_TotalValue').html(TotalDebit);
    if ($('#inputhiddenImpact').val() === 'C')
        jQuery('#TotalValueNumber').html(TotalCredit);
    if ($('#inputhiddenImpact').val() === 'D')
        jQuery('#TotalValueNumber').html(TotalDebit);



    //jQuery('#pAnalatical').html('<b>Analatical:</b>'+AnalyticalQID_Name);

    //jQuery('#pAunit').html('<b>Aunit:</b>' +AUnitQID_Name);

    jQuery('#h3Compny').html(iAccountQID_Name);

    jQuery('#pEntriesDate').html('<b> Date :</b>' +Date);

    //jQuery('#pSystemDescription').html(SystemDescription);

    //jQuery('#pDiff').html('<b>Diff:</b>' + ValueDiff);

    //jQuery('#pTotalCredit').html('<b>Total Credit :</b>' + TotalCredit);//html(TotalCredit);

    //jQuery('#pTotalDibt').html('<b>Total Dibt :</b>' +TotalDebit);

    //jQuery('#pISConfirmed').html('<b>Confirm:</b>' +IsConfirmeds);

    //jQuery('#pYear').html('<b>Year:</b>' +YearQID_Name);

    //jQuery('#pPeriod').html('<b>period:</b>' +PeriodQID_Name);

    //jQuery('#pEntries_Description').html(Description);
}


function Entries_DetailPrint_Qry(ChartQID, iQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    let arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    //let argu = arg.split(';');
    //let ChartQID = argu[0];
    //let iQID = argu[1];


    let argument = [];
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
    if ($('#inputhiddenImpact').val() === 'C')
        argument.push('Impact = \'D\'');//Where
    else
        argument.push('Impact = \'C\'');//Where

    argument.push('');//Keyword
    argument.push('ORDER BY [DebitValue] DESC');//Order

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Entry_Details.asmx/iGld_Entry_Details_Qry";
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
    let rows = jQuery.parseJSON(result);


    let msg = rows.iMessage;
    let cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    let htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        let row = rows.iData[i];
        let ChartQID = row["ChartQID"];
        let EntryQID = row["EntryQID"];
        let DetailID = row["DetailID"];
        let Value = row["Value"];
        let Impact = row["Impact"];
        let Description = row["Description"];
        let AccountQID_Name = row["AccountQID_Name"];
        let AccountQID_iUID = row["AccountQID_iUID"];
        let DebitValue = row["DebitValue"];
        let CraidetValue = row["CraidetValue"];
        let TextAmount = row["TextAmount"];
        let checkAccountantQID = $('#inputhiddenAccountant').val();
        let IsConfirmedD = jQuery('#labelisConfirm').html();
        let ByAccountantQID = jQuery('#labelByAccountant').html();
        let AccountantQID = jQuery('#labelAccountant').html();
      

            htmlrow += '<tr>';
            htmlrow += '<td>' + (i + 1) + '</td>';
            //htmlrow += '<td>' + AccountQID_iUID + '</td>';
            htmlrow += '<td>' + AccountQID_Name + '</td>';
            htmlrow += '<td>' + Description + '</td>';
        if ($('#inputhiddenImpact').val() === 'C')
            htmlrow += '<td>' + DebitValue + '</td>';
        else  
            htmlrow += '<td>' + CraidetValue + '</td>';
            htmlrow += '<td>' + TextAmount + '</td>';
            //htmlrow += '<td>' + CraidetValue + '</td>';
            htmlrow += '</tr>';

    }

    jQuery('#tbodyEntriesDetail_Print').html(htmlrow);


}

//function Entry_AnalyticalPrint_Qry(ChartQID, iQID) {
//    jQuery('#divMessage').remove();
//    jQuery('#divShowProgress').remove();

//    let Entrycred;

//    Entrycred = jQuery('#inputhiddenCredential').val();

//    Entrycred = JSON.parse(Entrycred);
//    let arr = [];
//    arr.push(Entrycred.h);
//    arr.push(Entrycred.m);
//    arr.push(Entrycred.u);

//    //let argu = arg.split(';');
//    //let ChartQID = argu[0];
//    //let iQID = argu[1];

//    let argument = [];
//    argument.push(ChartQID);//ChartQID
//    argument.push(iQID);//EntryQID
//    argument.push('');//AnalyticalQID
//    argument.push('');//AUnitQID
//    argument.push('');//Top
//    argument.push('');//Where
//    argument.push('');//Keyword
//    argument.push('');//Order

//    let data = { Credential: arr, Data: argument };
//    let datastr = JSON.stringify(data);
//    let srv = "/iServices/Core/Gld/Entry_Analytical.asmx/iGld_Entry_Analytical_Qry";
//    //ShowProgressSmall("#divEntries_detail");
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

//                ShowEntriesAnalyticalPrint(response.d);
//                jQuery('#divShowProgress').remove();
//            },
//            error: function (response, status, err) {
//                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
//                jQuery('#divShowProgress').remove();
//            }
//        });
//}
//function ShowEntriesAnalyticalPrint(result) {
//    let rows = jQuery.parseJSON(result);


//    let msg = rows.iMessage;
//    let cls = rows.iClass;
//    //let Policy = jQuery('#divPoliciesPanel').html();
//    //jQuery('#divPolicies').html('');


//    //jQuery('#tbodyEntries_detail').html('');

//    if (cls !== "Success") {
//        AlertDissmissalText(msg, cls, "#divPreloader", "after");
//        return;
//    }


//    let htmlrow = '';
//    for (i = 0; i < rows.iData.length; ++i) {

//        let row = rows.iData[i];
//        //let ChartQID = row["ChartQID"];
//        //let iQID = row["iQID"];
//        //let Date = row["Date"];
//        let AnalyticalName = row["AnalyticalQID_Name"];
//        let AUnitName = row["AUnitQID_Name"];

//        htmlrow += '<tr>';
//        htmlrow += '<td>' + (i + 1) + '</td>';
//        htmlrow += '<td>' + AnalyticalName + '</td>';
//        htmlrow += '<td>' + AUnitName + '</td>';
//        htmlrow += '</tr>';

//    }

//    jQuery('#tbodyEntriesAnalyticalPrint').html(htmlrow);

//}

function Register_TransactionsAccountant_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    let arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);

    let argument = [];

    let hashes = window.location.href;
    let argu = hashes.split('/');
    let ChartQID = argu[5];
    //alert(ChartQID);
    let iQID = argu[6];
    //alert(iQID);

    argument.push(ChartQID); //ChartQID
    argument.push(iQID); //iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//Current Accountant


    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Register_Transactions.asmx/iGld_Register_Transactions_Qry";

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
                GetRegister_TransactionsAccountant(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function GetRegister_TransactionsAccountant(result) {

    let rows = jQuery.parseJSON(result);

    let msg = rows.iMessage;
    let cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    let row = rows.iData[0];
    let AccountantQID = row.AccountantQID;
    let AccountantQID_Name = row.AccountantQID_Name;
    let Impact = row.Impact;
    jQuery('#sapnRegister_TransactionsAccountant').html(AccountantQID_Name);
    $('#inputhiddenImpact').val(Impact);
}

function InitEntriesPrint() {

    let url = "/iServices/Utilities/Encryption.asmx/GetCredential";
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
                Register_TransactionsAccountant_Qry();
                EntriesPrint_Qry();
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
