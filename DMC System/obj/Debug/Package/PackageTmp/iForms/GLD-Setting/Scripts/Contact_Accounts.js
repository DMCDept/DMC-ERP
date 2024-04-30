jQuery(window).ready(
    function () {
        $('#tableContact_Account').DataTable();
        InitContact_Account();
    }
);

function InitContact_Account() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#divContact_Accounts");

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
                initCurrentChart();
                setTimeout(initSelectCommands, 2000);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });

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
                AlertDissmissalText(err, "Danger", "#divContact_Accounts", "before");
            }
        });
}

function getChart(result) {
    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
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
    Account_Qry();
    filterAccountsCommands();    
    selectRepCommands();
    selectContactCommands();
    Contact_Accounts_QryChartQID(iQID);
}

function Contact_Accounts_QryChartQID(ChartQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_AccountLoad").removeClass(["d-none"]);

    var Entrycred;

    Entrycred = jQuery('#inputhiddenCredential').val();

    Entrycred = JSON.parse(Entrycred);
    var arr = [];
    arr.push(Entrycred.h);
    arr.push(Entrycred.m);
    arr.push(Entrycred.u);
    

    var argument = [];
    argument.push(ChartQID);//ChartQID

    let ContactQID = jQuery('#SelectContact').val();
    if (ContactQID === 'Load' || faltyValue(ContactQID))
        ContactQID = '';
    argument.push(ContactQID);//ContactQID

    
    let RepQID = $('#SelectRep').val();
    if (RepQID === 'Load' || faltyValue(RepQID))
        RepQID = '';
    argument.push(RepQID);//RepQID

    let AccountQID = jQuery('#FilterByAccount').val();
    if (AccountQID === 'Load' || faltyValue(AccountQID))
        AccountQID = '';
    argument.push(AccountQID);//AccountQID

    argument.push('');//CurrencyQID
    //let AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    //if (faltyValue(AnalyticalsQID))
    //    AnalyticalsQID = '';
    //else
    //    AnalyticalsQID = jQuery('#selectAnalyticalsFilter').val();
    //argument.push(AnalyticalsQID);//AnalyticalsQID
    argument.push('');//AnalyticalsQID
    //let AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    //if (faltyValue(AnalyticalsUnitQID))
    //    AnalyticalsUnitQID = '';
    //else
    //    AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter').val();
    //argument.push(AnalyticalsUnitQID);
    argument.push(''); //AnalyticalsUnitQID
    argument.push('');//BankAccountQID

    let Top = 'Top ' + $('#inputTop').val();//Top
    argument.push(Top); 
    
    argument.push('');//Where

    let Keyword = '%' + jQuery('#inputKeyword').val() + '%';//Keyword
    if (faltyValue(Keyword))
        argument.push('');
    else
        argument.push(Keyword);

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Contact_Accounts.asmx/iGld_Contact_Accounts_Qry";
   
    //ShowProgressSmall("#divtableContact_Accounts");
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
                ShowContact_AccountResults(response.d);
                ShowContact_Account(response.d);
                jQuery('#divShowProgress').remove();
                $("#Contact_AccountLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.Message, "Danger", "#divContact_Accounts", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function AddOrEdit(event) {
    if (event == 'Add') {
        $('#saveupdate').addClass(['d-none']);
        $('#saveinsert').removeClass(['d-none']);
    }
    else if (event == 'Edit') {
        $('#saveupdate').removeClass(['d-none']);
        $('#saveinsert').addClass(['d-none']);
    }
}
function CheckInsertUpdate(event){
    if (event == 'insert')
        Contact_Accounts_Insert();
    else if (event == 'update')
        Contact_Accounts_Update();
}

//Save
function Contact_Accounts_Insert() {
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

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID 
    let ContactQID = $('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 
    let RepQID = $('#SelectRep').val();
    argument.push(RepQID);//RepQID 
    let AccountQID = jQuery('#FilterByAccount').val();
    argument.push(AccountQID);//AccountQID       

    let CurrencyQID = jQuery('#SelectCurrency').val();
    argument.push(CurrencyQID); //CurrencyQID

    let AnalyticalQID = jQuery('#SelectAnalytical').val();
    argument.push(AnalyticalQID); //AnalyticalQID 

    let AUnitQID = jQuery('#SelectAnalyticalsUnit').val();
    argument.push(AUnitQID); //AUnitQID

    let BankAccountQID = jQuery('#SelectBankAccount').val();
    argument.push(BankAccountQID); //BankAccountQID 

    let Notes = jQuery('#textareaNotes').val();
    argument.push(Notes);//Notes     

    let IsEnabled = '';
    if ($("#checkboxIsEnabled").is(':checked'))
        IsEnabled = true;
    else
        IsEnabled = false;
    argument.push(IsEnabled);//IsEnabled   
    

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Contact_Accounts.asmx/iGld_Contact_Accounts_Ins";
    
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
                ShowNewContact_Account(response.d);               
                clearForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Accounts", "before");                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Accounts", "before");
            }
        });
}

function Contact_Accounts_Update() {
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

    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);//ChartQID 
    argument.push(ChartQID);//ChartQIDOld 
    let ContactQID = $('#inputhiddenContactQID').val();
    argument.push(ContactQID);//ContactQID 
    argument.push(ContactQID);//ContactQIDOld 
    let RepQID = $('#inputhiddenReps').val();
    argument.push(RepQID);//RepQID 
    argument.push(RepQID);//RepQIDOld
    let AccountQID = jQuery('#FilterByAccount').val();
    argument.push(AccountQID);//AccountQID     

    let CurrencyQID = jQuery('#SelectCurrency').val();
    argument.push(CurrencyQID); //CurrencyQID

    let AnalyticalQID = jQuery('#SelectAnalytical').val();
    argument.push(AnalyticalQID); //AnalyticalQID 

    let AUnitQID = jQuery('#SelectAnalyticalsUnit').val();
    argument.push(AUnitQID); //AUnitQID

    let BankAccountQID = jQuery('#SelectBankAccount').val();
    argument.push(BankAccountQID); //BankAccountQID 

    let Notes = jQuery('#textareaNotes').val();
    argument.push(Notes);//Notes     

    let IsEnabled = '';
    if ($("#checkboxIsEnabled").is(':checked'))
        IsEnabled = true;
    else
        IsEnabled = false;
    argument.push(IsEnabled);//IsEnabled    

    //argument.push('');//iModify     9

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Contact_Accounts.asmx/iGld_Contact_Accounts_Upd";
   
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
                UpdateContact_AccountRow(response.d);
                clearForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Accounts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Accounts", "before");
            }
        });
}

function ShowNewContact_Account(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#FormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row["ChartQID"];
        var ContactQID = row["ContactQID"];
        var RepQID = row["RepQID"];
        var AccountQID = row["AccountQID"];
        var CurrencyQID = row["CurrencyQID"];
        var BankAccountQID = row["BankAccountQID"];
        var Notes = row["Notes"];
        var AccountQID_Name = row["AccountQID_Name"];
        var AccountQID_iUID = row["AccountQID_iUID"];
        var BankAccountQID_Description = row["BankAccountQID_Description"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];
        var ChartQID_Name = row["ChartQID_Name"];
        var ContactQID_Name = row["ContactQID_Name"];
        var RepQID_Name = row["RepQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        newrowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-AccountQID_NameField">' + AccountQID_iUID + ' - ' + AccountQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-CurrencyQID_NameField">' + CurrencyQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-BankAccountQID_DescriptionField">' + BankAccountQID_Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-NotesField">' + Notes + '</td>';

        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + ContactQID + ';' + RepQID + '" onclick="AddOrEdit(' + "'Edit'" + '); Contact_Accounts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ChartQID + ';' + ContactQID + ';' + RepQID + '" onclick="Contact_Accounts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Account').prepend(newrowdetails);

}

function UpdateContact_AccountRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
        return;
    }

    var row = rows.iData[0];
    var ChartQID = row["ChartQID"];
    var ContactQID = row["ContactQID"];
    var RepQID = row["RepQID"];
    var AccountQID = row["AccountQID"];
    var CurrencyQID = row["CurrencyQID"];
    var BankAccountQID = row["BankAccountQID"];
    var Notes = row["Notes"];
    var AccountQID_Name = row["AccountQID_Name"];
    var AccountQID_iUID = row["AccountQID_iUID"];
    var BankAccountQID_Description = row["BankAccountQID_Description"];
    var CurrencyQID_Name = row["CurrencyQID_Name"];
    var ChartQID_Name = row["ChartQID_Name"];
    var ContactQID_Name = row["ContactQID_Name"];
    var RepQID_Name = row["RepQID_Name"];

    //$('#inputhiddenChartQID').val(ChartQID);
    $('#inputhiddenContactQID').val(ContactQID);
    $('#inputhiddenReps').val(RepQID);

    var UpdRow = jQuery('#' + ChartQID + '-' + ContactQID + '-' + RepQID + '-tr');

    UpdRow.find('#' + ChartQID + '-' + ContactQID + '-' + RepQID + '-ContactQID_NameField').text(ContactQID_Name);
    UpdRow.find('#' + ChartQID + '-' + ContactQID + '-' + RepQID + '-AccountQID_NameField').text(AccountQID_iUID+' - '+AccountQID_Name);
    UpdRow.find('#' + ChartQID + '-' + ContactQID + '-' + RepQID + '-CurrencyQID_NameField').text(CurrencyQID_Name);
    UpdRow.find('#' + ChartQID + '-' + ContactQID + '-' + RepQID + '-BankAccountQID_DescriptionField').text(BankAccountQID_Description);
    UpdRow.find('#' + ChartQID + '-' + ContactQID + '-' + RepQID + '-NotesField').text(Notes);
} 

//view
function Contact_Accounts_View(event,argu) {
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

    var argus = argu.split(';');
    var ChartQID = argus[0];
    var ContactQID = argus[1];
    var RepQID = argus[2];

    argument.push(ChartQID);//ChartQID
    argument.push(ContactQID);//ContactQID
    argument.push(RepQID);//RepQID
    argument.push('');//AccountQID
    argument.push('');//CurrencyQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//BankAccountQID

    let Top = 'Top 1';
    argument.push(Top);//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Contact_Accounts.asmx/iGld_Contact_Accounts_Qry";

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
                    ViewContact_Accounts(response.d);
                    ViewSelectCommands(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Account(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divdivContact_Accounts", "before");
            }
        });


}

function ViewContact_Accounts(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divdivContact_Accounts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var ChartQID = row.ChartQID;
    var ContactQID = row.ContactQID;
    var RepQID = row.RepQID;
    var AccountQID = row.AccountQID;
    var CurrencyQID = row.CurrencyQID;
    var AnalyticalQID = row.AnalyticalQID;
    var AUnitQID = row.AUnitQID;
    var BankAccountQID = row.BankAccountQID;
    var Notes = row.Notes;
    var IsEnabled = row.IsEnabled;
    var iAccountQID = row.iAccountQID;
    var iEntry = row.iEntry;
    var iEntryTime = row.iEntryTime;
    var iEntrySystem = row.iEntrySystem;
    var iEntryDevice = row.iEntryDevice;
    var iModify = row.iModify;
    var iModifyTime = row.iModifyTime;
    var iModifySystem = row.iModifySystem;
    var iModifyDevice = row.iModifyDevice;

    var AccountQID_Name = row.AccountQID_Name;
    var AccountQID_iUID = row.AccountQID_iUID;
    var AUnitQID_Name = row.AUnitQID_Name;
    var AnalyticalQID_Name = row.AnalyticalQID_Name;
    var BankAccountQID_Description = row.BankAccountQID_Description;
    var CurrencyQID_Name = row.CurrencyQID_Name;
    var iAccountQID_Name = row.iAccountQID_Name;
    var ChartQID_Name = row.ChartQID_Name;
    var ContactQID_Name = row.ContactQID_Name;
    var RepQID_Name = row.RepQID_Name;
      

    //$('#inputhiddenChartQID').val(ChartQID);
    $('#inputhiddenContactQID').val(ContactQID);
    $('#inputhiddenReps').val(RepQID);

    let EmptyLbl = 'This Field Is Empty';


    //basictab
     //if (IsEnabled === true || IsEnabled === 'True')
    if (isTruth(IsEnabled))   
        $("#checkboxIsEnabled").prop("checked", true);
    else
        $("#checkboxIsEnabled").prop("checked", false);

    jQuery('#textareaNotes').val(Notes);   

    jQuery('#labelChartQID').text(ChartQID);
    jQuery('#labelContactQID').text(ContactQID);
    jQuery('#labelRepQID').text(RepQID);
    jQuery('#labelAccountQID').text(AccountQID);
    jQuery('#labelCurrencyQID').text(CurrencyQID);
    jQuery('#labelAnalyticalQID').text(AnalyticalQID);
    jQuery('#labelAUnitQID').text(AUnitQID);
    jQuery('#labelBankAccountQID').text(BankAccountQID);

    //trackingtab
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

//Qry
function Contact_Accounts_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_AccountLoad").removeClass(["d-none"]);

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

    let ContactQID = jQuery('#SelectContact').val();
    if (ContactQID === 'Load' || faltyValue(ContactQID))
        ContactQID = '';
    argument.push(ContactQID);//ContactQID


    let RepQID = $('#SelectRep').val();
    if (RepQID === 'Load' || faltyValue(RepQID))
        RepQID = '';
    argument.push(RepQID);//RepQID

    let AccountQID = jQuery('#FilterByAccount').val();
    if (AccountQID === 'Load' || faltyValue(AccountQID))
        AccountQID = '';
    argument.push(AccountQID);//AccountQID
    argument.push('');//CurrencyQID   
    argument.push('');//AnalyticalsQID   
    argument.push(''); //AnalyticalsUnitQID
    argument.push('');//BankAccountQID

    let Top = 'Top ' + $('#inputTop').val();//Top
    argument.push(Top);

    argument.push('');//Where

    let Keyword = '%' + jQuery('#inputKeyword').val() + '%';//Keyword
    if (faltyValue(Keyword))
        argument.push('');
    else
        argument.push(Keyword);

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Contact_Accounts.asmx/iGld_Contact_Accounts_Qry";
   
    //ShowProgressSmall("#divtableContact_Accounts");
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
                ShowContact_AccountResults(response.d);
                ShowContact_Account(response.d);
                jQuery('#divShowProgress').remove();
                $("#Contact_AccountLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divContact_Accounts", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function ShowContact_AccountResults(result) {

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
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

function ShowContact_Account(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#tbodyContact_Account').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
        return;
    }

    formLbl = "$('#FormLbl').text('Update');";

    var rownumber = 1;
    var rowdetails = '';   
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row.ChartQID;
        var ContactQID = row.ContactQID;
        var RepQID = row.RepQID;
        var AccountQID = row.AccountQID;
        var CurrencyQID = row.CurrencyQID;  
        var AnalyticalQID = row.AnalyticalQID;
        var AUnitQID = row.AUnitQID;
        var BankAccountQID = row.BankAccountQID;
        var Notes = row.Notes;
        var IsEnabled = row.IsEnabled;   
        var iAccountQID = row.iAccountQID;
        var iEntry = row.iEntry;
        var iEntryTime = row.iEntryTime;
        var iEntrySystem = row.iEntrySystem;
        var iEntryDevice = row.iEntryDevice;
        var iModify = row.iModify;
        var iModifyTime = row.iModifyTime;
        var iModifySystem = row.iModifySystem;
        var iModifyDevice = row.iModifyDevice;

        var AccountQID_Name = row.AccountQID_Name;
        var AccountQID_iUID = row.AccountQID_iUID;
        var AUnitQID_Name = row.AUnitQID_Name;
        var AnalyticalQID_Name = row.AnalyticalQID_Name;
        var BankAccountQID_Description = row.BankAccountQID_Description;
        var CurrencyQID_Name = row.CurrencyQID_Name;
        var iAccountQID_Name = row.iAccountQID_Name;
        var ChartQID_Name = row.ChartQID_Name;
        var ContactQID_Name = row.ContactQID_Name;
        var RepQID_Name = row.RepQID_Name;

        rowdetails += '<tr class="align-content-center" id="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-ContactQID_NameField">' + ContactQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-AccountQID_NameField">' + AccountQID_iUID+' - '+AccountQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-CurrencyQID_NameField">' + CurrencyQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-BankAccountQID_DescriptionField">' + BankAccountQID_Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ChartQID + '-' + ContactQID + '-' + RepQID + '-NotesField">' + Notes + '</td>';
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ChartQID + ';' + ContactQID + ';' + RepQID + '" onclick="AddOrEdit(' + "'Edit'" + '); Contact_Accounts_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ChartQID + ';' + ContactQID + ';' + RepQID + '" onclick="Contact_Accounts_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Account').append(rowdetails);

}

function ViewSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divGroups", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var CurrencyQID = row["CurrencyQID"];
    var CurrencyQID_Name = row["CurrencyQID_Name"];
    var AnalyticalQID = row["AnalyticalQID"];
    var AnalyticalQID_Name = row["AnalyticalQID_Name"];
    var AUnitQID = row["AUnitQID"];
    var AUnitQID_Name = row["AUnitQID_Name"];
    var BankAccountQID = row["BankAccountQID"];
    var BankAccountQID_Description = row["BankAccountQID_Description"];

    //Currency
    let Currencyoption = '<optgroup id="optgroupSelectedCurrencyoptions" label="Selected Currency">\n';
    Currencyoption += '<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>\n';
    Currencyoption += '</optgroup>';
    jQuery('#SelectCurrency').prepend(Currencyoption);
    jQuery('#SelectCurrency').val(CurrencyQID);
    $("#SelectCurrency").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });


    //Analytical
    let Analyticaloption = '<optgroup id="optgroupSelectedAnalyticaloptions" label="Selected Analytical">\n';
    Analyticaloption += '<option value="' + AnalyticalQID + '">' + AnalyticalQID_Name + '</option>\n';
    Analyticaloption += '</optgroup>';
    jQuery('#SelectAnalytical').prepend(Analyticaloption);
    jQuery('#SelectAnalytical').val(AnalyticalQID);
    $("#SelectAnalytical").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    

    //AUnit
    let AUnitoption = '<optgroup id="optgroupSelectedAUnitoptions" label="Selected AUnit">\n';
    AUnitoption += '<option value="' + AUnitQID + '">' + AUnitQID_Name + '</option>\n';
    AUnitoption += '</optgroup>';
    jQuery('#SelectAnalyticalsUnit').prepend(AUnitoption);
    jQuery('#SelectAnalyticalsUnit').val(AUnitQID);
    $("#SelectAnalyticalsUnit").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    

    //BankAccount
    let BankAccountoption = '<optgroup id="optgroupSelectedBankAccountoptions" label="Selected BankAccount">\n';
    BankAccountoption += '<option value="' + BankAccountQID + '">' + BankAccountQID_Description + '</option>\n';
    BankAccountoption += '</optgroup>';
    jQuery('#SelectBankAccount').prepend(BankAccountoption);
    jQuery('#SelectBankAccount').val(BankAccountQID);
    $("#SelectBankAccount").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });

}


//Delete
function Contact_Accounts_Delete() {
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


    let ChartQID = $('#inputhiddenChartQID').val();
    let ContactQID = $('#inputhiddenContactQID').val();
    let RepQID = $('#inputhiddenReps').val();

    argument.push(ChartQID);//ChartQID  
    argument.push(ContactQID);//ContactQID  
    argument.push(RepQID);//RepQID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Contact_Accounts.asmx/iGld_Contact_Accounts_Del";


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
                jQuery('#' + ChartQID + '-' + ContactQID + '-' + RepQID + '-tr').remove();
                $('#inputhiddenContactQID').val('');
                $('#inputhiddenReps').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Accounts", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Accounts", "before");
            }
        });

}

function DeleteContact_Account(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Accounts", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    var ChartQID = row["ChartQID"];
    var ContactQID = row["ContactQID"];
    var RepQID = row["RepQID"];
    $('#inputhiddenChartQID').val(ChartQID);
    $('#inputhiddenContactQID').val(ContactQID);
    $('#inputhiddenReps').val(RepQID);

}

//Clear
function clearFilters() {
    jQuery('#SelectRep').val('');
    $("#SelectRep").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectRepoptions").remove();

    jQuery('#SelectContact').val('');
    $("#SelectContact").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectContactoptions").remove();

    jQuery('#FilterByAccount').val('');
    $("#FilterByAccount").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupFilterByAccountoptions").remove();
}
function clearForm() {  

    jQuery('#SelectCurrency').val('');
    $("#SelectCurrency").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedCurrencyoptions").remove();

    jQuery('#SelectBankAccount').val('');
    $("#SelectBankAccount").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedBankAccountoptions").remove();

    jQuery('#SelectAnalytical').val('');
    $("#SelectAnalytical").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedAnalyticaloptions").remove();

    jQuery('#SelectAnalyticalsUnit').val('');
    $("#SelectAnalyticalsUnit").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedAUnitoptions").remove();


    jQuery('#textareatextareaNotes').val("");
    $("#checkboxIsEnabled").prop("checked", true);
   
}
