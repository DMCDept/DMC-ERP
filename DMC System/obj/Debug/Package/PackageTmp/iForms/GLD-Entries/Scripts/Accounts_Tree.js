
jQuery(window).ready(
    function () {
        //$('#tableAccounts').DataTable();
        //$('#TreeViewAccounts').treeview();
        // $('#tbodyAccounts_detail').DataTable();
        InitAccounts();
        //$('#buttonrefresh').click(function () { Accounts_Qry() })
    }
);
$("#selectAnalyticals").change(function () {
    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (AnalyticalQID == null || AnalyticalQID == "undefined" || AnalyticalQID == "Select")
        $('#selectAnalyticalUnits').prop('disabled', true);
    else
        $('#selectAnalyticalUnits').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID);
});

$("#selectAnalyticalsFilter").change(function () {
    let AnalyticalQID = $('#selectAnalyticalsFilter  option:selected').val();//AnalyticalQID
    if (AnalyticalQID == null || AnalyticalQID == "undefined" || AnalyticalQID == "Select")
        $('#selectAnalyticalsUnitFilter').prop('disabled', true);
    else
        $('#selectAnalyticalsUnitFilter').prop('disabled', false);
    Analytical_Units_Qry(AnalyticalQID, 'ready');
});


function Accounts_Save() {
    let checkIQID = $('#labelQID').text();
    //let currentParentAccountQID = $('#labelQID').text();
    //let isParent = $('#isParentCheck').val();

    if (checkIQID === null || checkIQID === undefined || checkIQID === "") { Accounts_Insert(); }
    else { Accounts_Update(); }
}
function AssignParentAccount(iQID) {
    $('#isParentCheck').val(true);
    $('#inputhiddenParentAccountQID').val(iQID);
    $('#selectparentAccount').attr("disabled", "true");
    //alert('success!');
}

function Accounts_Insert() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];
    let ChartQID = $('#inputhiddenChartQID').val();
    argument.push(ChartQID);////ChartQID

    argument.push('');//iQID

    let ID = $('#inputID').val();//ID
    if (ID == null || ID == "undefined" || ID == "")
        argument.push('');
    else
        argument.push(ID);

    let iUID = $('#inputIUID').val();//iUID
    if (iUID == null || iUID == "undefined" || iUID == "")
        argument.push('');
    else
        argument.push(iUID);

    let Name = $('#inputName').val();//Name
    if (Name == null || Name == "undefined" || Name == "")
        argument.push('');
    else
        argument.push(Name);

    let Description = $('#textareaDescription').val();//Description
    if (Description == null || Description == "undefined" || Description == "")
        argument.push('');
    else
        argument.push(Description);

    let isParent = $('#isParentCheck').val();
    if (isParent === true || isParent === 'true' || isParent === "true") {
        let ParentAccountQID = $('#inputhiddenParentAccountQID').val();
        argument.push(ParentAccountQID);
        //alert(ParentAccountQID);
    }
    else {
        let ParentAccountQID = $('#selectparentAccount  option:selected').val();//ParentAccountQID
        if (ParentAccountQID == null || ParentAccountQID == "undefined" || ParentAccountQID == 'Select')
            argument.push('');
        else
            argument.push(ParentAccountQID);
    }
    let AccountantQID = $('#selectAccountnt  option:selected').val();//AccountantQID
    if (AccountantQID == null || AccountantQID == "undefined" || AccountantQID == 'Select')
        argument.push('');
    else
        argument.push(AccountantQID);

    let Impact = $('#selectImpact  option:selected').val();//Impact
    if (Impact == null || Impact == "undefined" || Impact == 'Select')
        argument.push('');
    else
        argument.push(Impact);

    let CurrencyQID = $('#selectCurrency  option:selected').val();//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(CurrencyQID);

    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (AnalyticalQID == null || AnalyticalQID == "undefined" || AnalyticalQID == 'Select')
        argument.push('');
    else
        argument.push(AnalyticalQID);

    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (AUnitQID == null || AUnitQID == "undefined" || AUnitQID == 'Select')
        argument.push('');
    else
        argument.push(AUnitQID);

    let BankAccountQID = $('#selectBankAccount  option:selected').val();//BankAccountQID
    if (BankAccountQID == null || BankAccountQID == "undefined" || BankAccountQID == 'Select')
        argument.push('');
    else
        argument.push(BankAccountQID);

    let ClassQID = $('#selectClass  option:selected').val();//ClassQID
    if (ClassQID == null || ClassQID == "undefined" || ClassQID == 'Select')
        argument.push('');
    else
        argument.push(ClassQID);

    let CategoryQID = $('#selectCategory  option:selected').val();//CategoryQID
    if (CategoryQID == null || CategoryQID == "undefined" || CategoryQID == 'Select')
        argument.push('');
    else
        argument.push(CategoryQID);

    let ClosingAccountQID = $('#selectCloseingAccount  option:selected').val();//ClosingAccountQID
    if (ClosingAccountQID == null || ClosingAccountQID == "undefined" || ClosingAccountQID == 'Select')
        argument.push('');
    else
        argument.push(ClosingAccountQID);
    //('input[name="inlineRadioOptions"]:checked')
    let radio = $('input[name="inlineRadioOptions"]:checked').val();//IsActive

    //let radioFalse = $('#RadioIsActiveFalse').val()//IsActive

    if (radio == null || radio == "" || radio == "undefined")//IsActive
        argument.push('');//IsActive
    else
        argument.push(radio);

    argument.push('');//iLevel
    argument.push('');//iSub
    argument.push('');//iPath


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Ins";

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
                GetAccountsform(response.d);
                GetAccountsTree();
                AlertDissmissalText("Account Was Successfully Saved", "Success", "#divPreloader", "after");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}

function Showinsertingrid(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    //jQuery('#tableAccounts tbody').html('');
    jQuery('#TreeViewAccounts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var NumberOfTable = rows.NoOfRecord;
    var NumberOfsearch = rows.ResultNoOfRecord;
    var NumberOfGrid = rows.NoOfRecordGrid;
    var AccountName = rows.iAccountName;
    //var htmlrow = '';
    /*for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var ID = row["ID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Impact = row["Impact"];
        var IsActive = row["IsActive"];

        var ParentAccountQID_Name = row["ParentAccountQID_Name"];


        //let CurrentAccountant
        //CurrentAccountant = $('#inputhiddenAccountents').val();
        //CurrentAccountant = jQuery.parseJSON(CurrentAccountant);

        //let rowuser = CurrentAccountant.iData[0];
        //let checkAccountantQID = rowuser.iQID;


        //htmlrow += '<tr id="trAccounts_' + iQID + '">';
        //htmlrow += '<td>' + (i + 1) + '</td>';
        //htmlrow += '<td>' + ID + '</td>';
        //htmlrow += '<td>' + iUID + '</td>';
        //htmlrow += '<td>' + Name + '</td>';
        //htmlrow += '<td>' + Impact + '</td>';
        //htmlrow += '<td>' + IsActive + '</td>';
        //htmlrow += '<td>' + ('<button type="button" data-toggle="modal" data-target="#exampleModal" name="' + ChartQID + ';' + iQID + '" onclick="Accounts_Qry_form(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="fas fa-search"></i></button>' +
        //    '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="DeletAccounts(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="mr-2 mdi mdi-delete-forever"></i></button>') +
        //    '</td>';
        //htmlrow += '</tr>';


    }
*/
    //jQuery('#tableAccounts tbody').prepend(htmlrow);
    jQuery('#atotalnumberTableAccounts').html(NumberOfTable);
    jQuery('#atotalnumbersearchAccounts').html(NumberOfsearch);

    jQuery('#spantotalnumberGridAccounts').html(NumberOfGrid);
    jQuery('#h4AccountName').html(AccountName);
}
function GetAccountsform(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;

    //jQuery('#TreeViewAccounts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    //var htmlrow = '';

    var row = rows.iData[0];

    var ChartQID = row.ChartQID;
    var iQID = row.iQID;
    var ID = row.ID;
    var iUID = row.iUID;
    var Name = row.Name;
    var Description = row.Description;
    var ParentAccountQID = row.ParentAccountQID;
    var AccountantQID = row.AccountantQID;
    var Impact = row.Impact;
    var CurrencyQID = row.CurrencyQID;
    var AnalyticalQID = row.AnalyticalQID;
    var AUnitQID = row.AUnitQID;
    var BankAccountQID = row.BankAccountQID;
    var ClassQID = row.ClassQID;
    var CategoryQID = row.CategoryQID;
    var ClosingAccountQID = row.ClosingAccountQID;
    var IsActive = row.IsActive;
    var ChartQID_Name = row.ChartQID_Name;


    jQuery('#labelChart').html(ChartQID);
    jQuery('#labelQID').html(iQID);
    jQuery('#labelParentAccount').html(ParentAccountQID);
    jQuery('#labelAccountant').html(AccountantQID);
    jQuery('#labelCurrency').html(CurrencyQID);
    jQuery('#labelAnalytical').html(AnalyticalQID);
    jQuery('#labelAUnit').html(AUnitQID);
    jQuery('#labelBank').val(BankAccountQID);
    jQuery('#labelClass').html(ClassQID);
    jQuery('#labelCategory').html(CategoryQID);
    jQuery('#labelClosingAccount').html(ClosingAccountQID);
    jQuery('#inputID').val(ID);
    jQuery('#inputIUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#selectImpact').val(Impact).trigger('change');
    $('#selectparentAccount').attr("disabled", "false");

    $('#inputhiddenChartQID').val(ChartQID);
    $('#inputhiddenChartQIDName').val(ChartQID_Name);

    if (IsActive !== "True")

        jQuery('#RadioIsActive').prop("checked", true);
    else
        $("#RadioIsActive").prop("checked", true);


    jQuery('#selectAccountnt').val(AccountantQID).trigger('change');
    jQuery('#selectparentAccount').val(ParentAccountQID).trigger('change');
    jQuery('#selectCloseingAccount').val(ClosingAccountQID).trigger('change');
    jQuery('#textareaDescription').html(Description);
    jQuery('#selectAnalyticalUnits').val(AUnitQID).trigger('change');
    jQuery('#selectAnalyticals').val(AnalyticalQID).trigger('change');
    jQuery('#selectBankAccount').val(BankAccountQID).trigger('change');
    jQuery('#selectCurrancy').val(CurrencyQID).trigger('change');
    jQuery('#selectClass').val(ClassQID).trigger('change');
    jQuery('#selectCategory').val(CategoryQID).trigger('change');


}

function Accounts_Update() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    /* let ChartQID = jQuery('#SelectChart').val();
     if (ChartQID === '')
         ChartQID = $('#inputhiddenChartQID').val();
     argument.push(ChartQID);//ChartQID 
     GetChartQIDName(ChartQID);*/
    let ChartQID = $('#labelChart').text();
    argument.push(ChartQID);////ChartQID
    argument.push(ChartQID);////ChartQIDOld
    let iQID = $('#labelQID').text();
    argument.push(iQID);////iQID
    argument.push(iQID);////iQIDOld

    let ID = $('#inputID').val();
    if (ID == null || ID == "undefined" || ID == "")//iD
        argument.push('');
    else
        argument.push(ID);

    let iUID = $('#inputIUID').val();
    if (iUID == null || iUID == "undefined" || iUID == "")//iUID
        argument.push('');
    else
        argument.push(iUID);////iUID

    let Name = $('#inputName').val();
    if (Name == null || Name == "undefined" || Name == "")//Name
        argument.push('');
    else
        argument.push(Name);////Name

    let Description = $('#textareaDescription').val();//Description
    if (Description == null || Description == "undefined" || Description == "")
        argument.push('');
    else
        argument.push(Description);

    let ParentAccountQID = $('#selectparentAccount  option:selected').val();//ParentAccountQID
    if (ParentAccountQID == null || ParentAccountQID == "undefined" || ParentAccountQID == 'Select')
        argument.push('');
    else
        argument.push(ParentAccountQID);

    let AccountantQID = $('#selectAccountnt  option:selected').val();//AccountantQID
    if (AccountantQID == null || AccountantQID == "undefined" || AccountantQID == 'Select')
        argument.push('');
    else
        argument.push(AccountantQID);

    let Impact = $('#selectImpact  option:selected').val();//Impact
    if (Impact == null || Impact == "undefined" || Impact == 'Select')
        argument.push('');
    else
        argument.push(Impact);

    let CurrencyQID = $('#selectCurrency  option:selected').val();//CurrencyQID
    if (CurrencyQID == null || CurrencyQID == "undefined" || CurrencyQID == 'Select')
        argument.push('');
    else
        argument.push(CurrencyQID);

    let AnalyticalQID = $('#selectAnalyticals  option:selected').val();//AnalyticalQID
    if (AnalyticalQID == null || AnalyticalQID == "undefined" || AnalyticalQID == 'Select')
        argument.push('');
    else
        argument.push(AnalyticalQID);

    let AUnitQID = $('#selectAnalyticalUnits  option:selected').val();//AUnitQID
    if (AUnitQID == null || AUnitQID == "undefined" || AUnitQID == 'Select')
        argument.push('');
    else
        argument.push(AUnitQID);

    let BankAccountQID = $('#selectBankAccount  option:selected').val();//BankAccountQID
    if (BankAccountQID == null || BankAccountQID == "undefined" || BankAccountQID == 'Select')
        argument.push('');
    else
        argument.push(BankAccountQID);

    let ClassQID = $('#selectClass  option:selected').val();//ClassQID
    if (ClassQID == null || ClassQID == "undefined" || ClassQID == 'Select')
        argument.push('');
    else
        argument.push(ClassQID);

    let CategoryQID = $('#selectCategory  option:selected').val();//CategoryQID
    if (CategoryQID == null || CategoryQID == "undefined" || CategoryQID == 'Select')
        argument.push('');
    else
        argument.push(CategoryQID);

    let ClosingAccountQID = $('#selectCloseingAccount  option:selected').val();//ClosingAccountQID
    if (ClosingAccountQID == null || ClosingAccountQID == "undefined" || ClosingAccountQID == 'Select')
        argument.push('');
    else
        argument.push(ClosingAccountQID);
    //var radioValue = $("input[name='inlineRadioOptions']:checked").val();
    let radiotrue = $('#RadioIsActive:checked').val();//IsActive
    //let radioFalse = $('#RadioIsActive').val()//IsActive

    if (radiotrue != null || radiotrue != "" || radiotrue != "undefined")//IsActive
        argument.push(radiotrue);//IsActive
    //else if (radioFalse != null || radioFalse != "" || radioFalse != "undefined")//IsActive
    //    argument.push(radioFalse);//IsActive
    else
        argument.push('');

    argument.push('');////iLevel
    argument.push('');////iSub
    argument.push('');////iPath

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Upd";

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

                ShowUbdateingrid(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
}
function ShowUbdateingrid(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);


    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();
    //jQuery('#divPolicies').html('');


    //jQuery('#tableAccounts tbody').html('');
    jQuery('#TreeViewAccounts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    var NumberOfTable = rows.NoOfRecord;
    var NumberOfsearch = rows.ResultNoOfRecord;
    jQuery('#atotalnumbersearchAccounts').html(NumberOfsearch);
    var NumberOfGrid = rows.NoOfRecordGrid;
    var AccountName = rows.iAccountName;
    /*var htmlrow = '';
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var ID = row["ID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Impact = row["Impact"];
        var IsActive = row["IsActive"];

        var ParentAccountQID_Name = row["ParentAccountQID_Name"];


        //let CurrentAccountant
        //CurrentAccountant = $('#inputhiddenAccountents').val();
        //CurrentAccountant = jQuery.parseJSON(CurrentAccountant);

        //let rowuser = CurrentAccountant.iData[0];
        //let checkAccountantQID = rowuser.iQID;


        //htmlrow += '<tr id="trAccounts_' + iQID + '">';
        //htmlrow += '<td>' + (i + 1) + '</td>';
        //htmlrow += '<td>' + ID + '</td>';
        //htmlrow += '<td>' + iUID + '</td>';
        //htmlrow += '<td>' + Name + '</td>';
        //htmlrow += '<td>' + Impact + '</td>';
        //htmlrow += '<td>' + IsActive + '</td>';
        //htmlrow += '<td>' + ('<button type="button" data-toggle="modal" data-target="#exampleModal" name="' + ChartQID + ';' + iQID + '" onclick="Accounts_Qry_form(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="fas fa-search"></i></button>' +
        //    '<button type="button" name="' + ChartQID + ';' + iQID + '" onclick="DeletAccounts(this.name)" class="btn waves-effect waves-light btn-primary" style="width:40%;border-radius:5px"><i class="mr-2 mdi mdi-delete-forever"></i></button>') +
        //    '</td>';
        //htmlrow += '</tr>';


    }*/

    //jQuery('#tableAccounts tbody').prepend(htmlrow);
    jQuery('#atotalnumberTableAccounts').html(NumberOfTable);
    jQuery('#atotalnumbersearchAccounts').html(NumberOfsearch);

    jQuery('#spantotalnumberGridAccounts').html(NumberOfGrid);
    jQuery('#h4AccountName').html(AccountName);

}

function Accounts_Qry() {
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
    argument.push('');//iQID
    argument.push('');//ParentAccountQID
    argument.push('');// AccountantQID
    argument.push('');//CurrencyQID    
    argument.push('');//AnalyticalsQID
    argument.push('');//AnalyticalsUnitQID
    argument.push('');//BankAccountQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//ClosingAccountQID
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//ResultNoOfRecord


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    //var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    //var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry_TreeView";
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Sp_Qry_Count";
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
                               
                let rows = jQuery.parseJSON(response.d);
                var NumberOfsearch = rows.ResultNoOfRecord;
                jQuery('#atotalnumbersearchAccounts').html(NumberOfsearch);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}

function Accounts_QryChartQID(ChartQID) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    //$("#TreeViewAccountsLoad").removeClass(["d-none"]);

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];


    argument.push(ChartQID);//ChartQID
    argument.push('');//iQID
    argument.push('');//ParentAccountQID
    argument.push('');//CurrencyQID
    let AnalyticalsQID = $('#selectAnalyticalsFilter  option:selected').val();//AnalyticalQID
    if (AnalyticalsQID == null || AnalyticalsQID == "undefined" || AnalyticalsQID == 'Select')
        argument.push('');
    else
        argument.push(AnalyticalsQID);

    let AnalyticalsUnitQID = $('#selectAnalyticalsUnitFilter  option:selected').val();//AUnitQID
    if (AnalyticalsUnitQID == null || AnalyticalsUnitQID == "undefined" || AnalyticalsUnitQID == 'Select')
        argument.push('');
    else
        argument.push(AnalyticalsUnitQID);

    argument.push('');//BankAccountQID

    let AccountantQID = $('#selectAccountntsoption  option:selected').val();//AUnitQID
    if (AccountantQID == null || AccountantQID == "undefined" || AccountantQID == 'Select')
        argument.push('');
    else
        argument.push(AccountantQID);
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//ClosingAccountQID
    let Top = 'Top ' + $('#inputTop').val();//Top
    argument.push(Top);

    argument.push('');//Where

    let Keyword = $('#inputKeyword').val();//Keyword
    if (Keyword == null || Keyword == "undefined" || Keyword == "")
        argument.push('');
    else
        argument.push(Keyword);
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    //var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry_TreeView";
    ShowProgressSmall("#TreeViewAccounts");
    //ShowProgressSmall("#divtableAccounts");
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
                //ShowAccountsTree(response.d);
                ShowAccounts(response.d);
                $('#inputhiddenChartQID').val(ChartQID);
                jQuery('#divShowProgress').remove();
                GetAccountsTree();
                //$("#TreeViewAccountsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });
}
function ShowAccounts(result) {
    //document.write(result);
    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;
    //var Policy = jQuery('#divPoliciesPanel').html();


    //jQuery('#TreeViewAccounts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }

    var NumberOfTable = rows.NoOfRecord;
    var NumberOfsearch = rows.ResultNoOfRecord;
    var NumberOfGrid = rows.NoOfRecordGrid;
    var AccountName = rows.iAccountName;
  
    jQuery('#atotalnumberTableAccounts').html(NumberOfTable);
    jQuery('#atotalnumbersearchAccounts').html(NumberOfsearch);

    jQuery('#spantotalnumberGridAccounts').html(NumberOfGrid);
    jQuery('#h4AccountName').html(AccountName);

}

function AccountntsFilter_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
                ShowAccountantsFilter(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowAccountantsFilter(result) {
    alert(result);
    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAccountntsoption').html('');
    $('#selectAccountntsoption').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        let Name = row.ContactQID_Name;
        let iQID = row.iQID;
        var op = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAccountntsoption').append(op);
    }
    var CurrentAccountant;
    CurrentAccountant = $('#inputhiddenAccountents').val();
    CurrentAccountant = jQuery.parseJSON(CurrentAccountant);

    if (CurrentAccountant.iData.length === 0)
        return;

    var rowuser = CurrentAccountant.iData[0];
    let iQID = rowuser.iQID;
    let Name = rowuser.ContactQID_Name;

    $('#h6AccountantName').html(Name);
    $('#selectAccountntsoption').val(iQID);
    //Accounts_Qry();
}

function Accountnts_Check_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
                $('#inputhiddenAccountents').val(response.d);
                //ShowAccountantsdddd(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}

function DeletAccounts(Deleteargument) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argu = Deleteargument.split(';');
    //alert('ChartQID = ' + argu[0] + ', iQID = ' + argu[1]);

    var ChartQID = argu[0];
    var iQID = argu[1];
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Del";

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
                GetAccountsTree();
                AlertDissmissalText("Account Was Deleted Successfully!", "Warning", "#divPreloader", "after");

                //$('#trAccounts_' + iQID).remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}


function Accounts_Qry_form(arg) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    //$("#TreeViewAccountsLoad").removeClass(["d-none"]);

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argu = arg.split(';');

    var ChartQID = argu[0];
    var iQID = argu[1];
    var argument = [];
    argument.push(ChartQID);//ChartQID
    argument.push(iQID);//iQID
    argument.push('');//YearQID
    argument.push('');//PeriodQID
    argument.push('');//AccountantQID
    argument.push('');//AccountantQID
    argument.push('');//ByAccountantQID
    argument.push('');//CurrencyQID
    argument.push('');//AccountQID
    argument.push('');//AnalyticalQID
    argument.push('');//AUnitQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";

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

                GetAccountsform(response.d);

                //$("#TreeViewAccountsLoad").addClass(["d-none"]);
                //viewselectcommands(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });
    //Accounts_Detail_Qry(arg);

}

function Analyticals_Qry(event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//ChartQID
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
                if (event === 'detail')
                    ShowAnalyticals(response.d);
                else
                    ShowFilterAnalyticals(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function Analytical_Units_Qry(AnalyticalQID, event) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//ChartQID
    if (AnalyticalQID == null || AnalyticalQID == "undefined" || AnalyticalQID == "Select")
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
                if (event === 'ready')
                    ShowAnalyticalUnitsFilter(response.d);
                else
                    ShowAnalyticalUnits(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAnalyticals').html('');
    $('#selectAnalyticals').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticals').append(optionAnalyticals);

    }
}
function ShowAnalyticalUnits(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAnalyticalUnits').html('');
    $('#selectAnalyticalUnits').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalUnits').append(optionAnalyticalUnits);

    }
}
function ShowFilterAnalyticals(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAnalyticalsFilter').html('');
    $('#selectAnalyticalsFilter').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticals = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalsFilter').append(optionAnalyticals);

    }
}
function ShowAnalyticalUnitsFilter(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectAnalyticalsUnitFilter').html('');
    $('#selectAnalyticalsUnitFilter').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionAnalyticalUnits = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectAnalyticalsUnitFilter').append(optionAnalyticalUnits);

    }
}

/* *********************************************************** */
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
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    let chartData = '';

    if (rows.iData.length === 0) {
        chartData += '<p> No Data To Provide</p>\n';
    }

    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row.iQID;
        //let iUID = row.iUID;
        let ChartName = row.Name;
        let chartLbl = "jQuery('#aChartsModal').text('" + ChartName + "');";
        chartData += '<div class="col-md-6 p-2">\n';
        chartData += '<button type="button" name="' + iQID + '" class="btn waves-effect waves-light btn-block btn-outline-dark" data-dismiss="modal" aria-hidden="true" onclick="' + chartLbl + 'Accounts_Qry_ChartQID_Tree(this.name);">' + ChartName + '</button>\n';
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
                getChart(response.d);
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
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }


    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row.iQID;
        //let iUID = row.iUID;
        let ChartName = row.Name;

        jQuery('#aChartsModal').text(ChartName);
        $('#inputhiddenChartQID').val(iQID);
    }
    Accounts_Qry();
    GetAccountsTree();
}

function Accounts_Qry_ChartQID_Tree(ChartQID) {
    $('#inputhiddenChartQID').val(ChartQID);
    Accounts_Qry();
    GetAccountsTree();
}

/* *********************************************************** */

function ClearAllfeilds() {
    $('#isParentCheck').val(false);
    $('#inputhiddenParentAccountQID').val('');
    $('#selectparentAccount').removeAttr("disabled");

    //$('#inputhiddenParentAccountQID').val('');
    jQuery('#labelChart').html('');
    jQuery('#labelQID').html('');
    jQuery('#labelAccountant').html('');
    jQuery('#labelCurrency').html('');
    jQuery('#labelAnalytical').html('');
    jQuery('#labelAUnit').html('');
    jQuery('#labelBank').html('');
    jQuery('#labelClass').html('');
    jQuery('#labelCategory').html('');
    jQuery('#labelClosingAccount').html('');
    jQuery('#labeliEntry').html('');
    jQuery('#labeliEntryTime').html('');
    jQuery('#labeliEntrySystem').html('');
    jQuery('#labeliEntryDevice').html('');
    jQuery('#labeliModify').html('');
    jQuery('#labeliModifyTime').html('');
    jQuery('#labeliModifySystem').html('');
    jQuery('#labeliModifyDevice').html('');
    jQuery('#inputID').val('');
    jQuery('#inputIUID').val('');
    jQuery('#inputName').val('');
    $('#textareaDescription').val('');
    $('input[name="inlineRadioOptions"]:checked').val(false)


    //$('#inputhiddenChartQID').val('');
    $('#inputhiddenChartQIDName').val('');
    jQuery('#SelectChart').val('');

    jQuery('#SelectChart').val($("#SelectChart option:first").val());
    $("#SelectChart").trigger('change');
    jQuery('#selectedChartOption').remove();

    jQuery('#selectImpact').val(null).trigger('change');
    jQuery('#RadioIsActiveTrue').val('');
    jQuery('#RadioIsActiveFalse').val('');
    jQuery('#selectAccountnt').val(null).trigger('change');
    jQuery('#selectparentAccount').val(null).trigger('change');
    jQuery('#selectCloseingAccount').val(null).trigger('change');
    jQuery('#textareaDescription').html('');
    jQuery('#selectAnalyticalUnits').val(null).trigger('change');
    jQuery('#selectAnalyticals').val(null).trigger('change');
    jQuery('#selectBankAccount').val(null).trigger('change');
    jQuery('#selectCurrancy').val(null).trigger('change');
    jQuery('#selectClass').val(null).trigger('change');
    jQuery('#selectCategory').val(null).trigger('change');
    //$('#mySelect2').val(null).trigger('change');
    //jQuery('#buttonDeleteForm').prop('disabled', false);
    //jQuery('#buttonSaveandNewForm').prop('disabled', false);
    //jQuery('#buttonSaveForm').prop('disabled', false);
    //jQuery('#buttonConfirmForm').prop('disabled', false);
    ////jQuery('#tracking').hide();
    //$('#selectAnalyticalUnits').prop('disabled', true);
    //ParentAccount_Qry();
    //ClosingAccount_Qry();
    //BankAccount_Qry();
    //Accountnts_Qry();
    //Currencies_Qry();
    //Categories_Qry();
    //Classes_Qry();
    //Analyticals_Qry('detail');

}

function ParentAccount_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//ChartQID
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
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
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
                ShowParentAccount(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
function ClosingAccount_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//ChartQID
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
    argument.push('iSub != 0');//Where
    argument.push('');//Keyword
    argument.push('');//Order


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    //var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry";
    var srv = "/iServices/Core/Gld/Accounts.asmx/iGld_Accounts_Qry_TreeView";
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
                ShowClosingAccount(response.d);
                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}
function BankAccount_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    argument.push('');//Current Accountant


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
                ShowBankAccount(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function Accountnts_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();


    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
function Currencies_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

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
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function Categories_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//ChartQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Categories.asmx/iGld_Entry_Categories_Qry";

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
                ShowCategories(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function Classes_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Accountcred;

    Accountcred = jQuery('#inputhiddenCredential').val();

    Accountcred = JSON.parse(Accountcred);
    var arr = [];
    arr.push(Accountcred.h);
    arr.push(Accountcred.m);
    arr.push(Accountcred.u);

    var argument = [];

    argument.push('');//ChartQID
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Entry_Classes.asmx/iGld_Entry_Classes_Qry";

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
                ShowClasses(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err.responseJSON.Message, "Danger", "#divPreloader", "after");
            }
        });

}
function ShowCategories(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectCategory').html('');
    $('#selectCategory').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCategory = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCategory').append(optionCategory);

    }
}
function ShowClasses(result) {

    var rows = jQuery.parseJSON(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectClass').html('');
    $('#selectClass').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionClass = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectClass').append(optionClass);

    }
}
function ShowCurrencies(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectCurrency').html('');
    $('#selectCurrency').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var Name = row.Name;
        var iQID = row.iQID;
        var optionCurrancy = '<option value="' + iQID + '">' + Name + '</option>';

        $('#selectCurrency').append(optionCurrancy);

    }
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
    //var CurrentAccountant
    //CurrentAccountant = $('#inputhiddenAccountents').val();
    //CurrentAccountant = jQuery.parseJSON(CurrentAccountant);

    //var rowuser = CurrentAccountant.iData[0];
    //var iQID = rowuser.iQID;
    //var Name = rowuser.ContactQID_Name;

    //$('#h6AccountantName').html(Name);
    //$('#selectAccountntsoption').val(iQID);
    //Accounts_Qry();
}
function ShowParentAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectparentAccount').html('');
    $('#selectparentAccount').append('<option>Select Parent Account</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        var iQID = row.iQID;
        var iUID = row.iUID;
        var Name = row.Name;

        let parentoption = '<option value="' + iQID + '">' + Name + '-(' + iUID + ')' + '</option>\n';
        $('#selectparentAccount').append(parentoption);
    }


}
function ShowClosingAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectCloseingAccount').html('');
    $('#selectCloseingAccount').append('<option>Select</option>');
    //for (i = 0; i < rows.iData.length; ++i) {

    //    var row = rows.iData[i];
    //    var iQID = row.iQID
    //    var iUID = row.iUID;
    //    var Name = row.Name;
    //    var op = '<option value="' + iQID + '">' + iUID + '-' + Name + '</option>';

    //    $('#selectCloseingAccount').append(op);
    //}


}
function ShowBankAccount(result) {

    var rows = jQuery.parseJSON(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divPreloader", "after");
        return;
    }
    $('#selectBankAccount').html('');
    $('#selectBankAccount').append('<option>Select</option>');
    for (i = 0; i < rows.iData.length; ++i) {

        var row = rows.iData[i];
        //var iUID = row.iUID;
        var Bank = row.Bank;
        var iQID = row.iQID;
        var optionBankAccount = '<option value="' + iQID + '">' + Bank + '</option>';

        $('#selectBankAccount').append(optionBankAccount);

    }
}

function InitAccounts() {

    var url = "/iServices/Utilities/Encryption.asmx/GetCredential";
    ShowProgressSmall("#TreeViewAccounts");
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
                initChartCommands();
                //Accounts_Qry();
                //selectChartQID();
                Accountnts_Check_Qry();
                AccountntsFilter_Qry();
                Analyticals_Qry('ready');
                ParentAccount_Qry();
                ClosingAccount_Qry();
                BankAccount_Qry();
                Accountnts_Qry();
                Currencies_Qry();
                Categories_Qry();
                Classes_Qry();
                Analyticals_Qry('detail');
                //Accounts_Qry();
                //  GetAccountsTree();

                jQuery('#divShowProgress').remove();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "after");
                jQuery('#divShowProgress').remove();
            }
        });

}

function GetAccountsTree() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    $("#TreeViewAccountsLoad").removeClass(["d-none"]);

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

    var data = { Credential: arr, ChartQID: ChartQID };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Accounts.asmx/AccountTreeRoot";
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
                ShowAccountsTree(response.d);
                $("#TreeViewAccountsLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                //AlertDissmissalText(err, "Danger", "#TreeViewAccounts", "after");
            }
        });

}

function ShowAccountsTree(result) {
    var treeViewData = jQuery.parseJSON(result);
    var $searchableTree = $('#treeview-searchable').treeview({
        levels: 1,
        selectedBackColor: "#03a9f3",
        onhoverColor: "rgba(0, 0, 0, 0.05)",
        expandIcon: 'fas fa-angle-double-down',
        collapseIcon: 'fas fa-angle-double-up',
        nodeIcon: 'fas fa-leaf',
        data: treeViewData,
    });
}