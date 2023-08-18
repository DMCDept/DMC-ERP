jQuery(window).ready(
    function () {
        InitAgingAccount();

    }
);

//Qry
function AgingAccount_Qry() {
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


    $('#inputhiddenChart').val($('#selectChartQID').val());
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//
    if (faltyValue(ChartQID))
        return;

    $('#inputhiddenProfile').val($('#inputhiddeniQID').val());
    let ProfileQID = $('#inputhiddenProfile').val();
    argument.push(ProfileQID);//
    if (faltyValue(ProfileQID))
        return;

    argument.push('');// AccountQID
    argument.push('');//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchDetail').val();
    if (!faltyValue(Keyword))
        Keyword = `%${Keyword}`;
    argument.push(Keyword);//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Age_Profile_Accounts.asmx/iGld_Age_Profile_Accounts_Qry";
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
                ShowAgingAccount(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAging", "before");
            }
        });


}
function clear_UQry() {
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
    
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//
    if (faltyValue(ChartQID))
        return;

    let ProfileQID = $('#inputhiddeniQID').val();
    argument.push(ProfileQID);//
    if (faltyValue(ProfileQID))
        return;

    argument.push('');// iQID
    argument.push('');// ParentUnitQID
    argument.push('');// ClosingAccountQID


    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Age_Profile_Accounts.asmx/iGld_Age_Profile_Accounts_Qry";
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
                ShowAgingAccount(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAging", "before");
            }
        });
}

function ShowAgingAccount(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyAgingAccounts').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row["ChartQID"];
        var ProfileQID = row["ProfileQID"];
        var AccountQID = row["AccountQID"];
        var AccountQID_Name = row["AccountQID_Name"];
        var IsStoped = row["IsStoped"];
        /*  var Description = row["Description"];
          var CurrencyQID_Name = row["CurrencyQID_Name"];
          var IsActive = row["IsActive"];
          var GenerateUID = row["GenerateUID"];*/
        rowdetails += '<tr class="align-content-center" id="' + ChartQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + ProfileQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + AccountQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + AccountQID + '-NameField">' + AccountQID_Name + '</td>';
        if (IsStoped === 'True') {
            rowdetails += "<td><a onclick=\"Aging_isstopped_upd('" + ChartQID + "," + ProfileQID + "," + AccountQID + "," + IsStoped + "')\"><i class=\"fa fa-lock\" aria-hidden=\"true\" style=\"color:red;cursor: pointer;\"></i></td>";
        }
        else {
            rowdetails += "<td> <a onclick=\"Aging_isstopped_upd('" + ChartQID + "," + ProfileQID + "," + AccountQID + "," + IsStoped + "')\"><i class=\"fa fa-unlock\" aria-hidden=\"true\" style=\"color:green; cursor: pointer;\"></i></td>";

        }


        rowdetails += '<td class="text-center">';

        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + AccountQID + '" onclick="AgingAccount_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal1" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>'; //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }


    $('#tbodyAgingAccounts').append(rowdetails);
}


function Aging_isstopped_upd(argu) {

    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);



    let argument = argu.split(',');

    let ChartQID = argument[0];
    let ProfileQID = argument[1];
    let AccountQID = argument[2];
    let IsStoped = argument[3];

    argument.push(ChartQID); //accountqid
    argument.push(ProfileQID); //isstoped
    argument.push(AccountQID); //isstoped
    argument.push(IsStoped); //isstoped


    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Core/Gld/Age_Profile_Accounts.asmx/iGld_Age_Profile_Accounts_Sp_Upd";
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
                AgingAccount_Qry();
            },

            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        });


}


//isert or update 
function saveUOrUpdate() {
    if (faltyValue(jQuery('#inputhiddenUiQID').val())) {
        saveAgingAccount();
    }
    else {
        AgingAccount_update();
    }
}

//view
function AgingAccount_View(event,AccountQID ) {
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
    argument.push('');
    argument.push('');
    argument.push(AccountQID);// AccountQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Age_Profile_Accounts.asmx/iGld_Age_Profile_Accounts_Qry";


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
                    ViewAgingAccount(response.d);
                }
                if (event === 'DeleteCick') {
                    AgingAccount_delete(AccountQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        });


}
function ViewAgingAccount(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let ChartQID = row["ChartQID"];
    let ProfileQID = row["ProfileQID"];
    let IsStoped = row["IsStoped"];
    let AccountQID_Name = row["AccountQID_Name"];

    

    $('#inputhiddenChart').val(ChartQID);
    $('#inputhiddenProfile').val(ProfileQID);
    $('#selectAccountQID').val(AccountQID);
    if (IsStoped === true || IsStoped === 'True')
        $("#CheckBoxIsStoped").prop("checked", false);
    else
        $("#CheckBoxIsStoped").prop("checked", true);
   
}

//insert
function saveAgingAccount() {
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

    let ChartQID = jQuery('#selectChartQID').val();
    argument.push(ChartQID); //ChartQID

    if (faltyValue(ChartQID))
        return;

    let ProfileQID = jQuery('#inputhiddeniQID').val();
    argument.push(ProfileQID); //ChartQID

    if (faltyValue(ProfileQID))
        return;


    let AccountQID = jQuery('#selectAccountQID').val();
    argument.push(AccountQID);

    let IsStoped = '';
    if ($("#CheckBoxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Age_Profile_Accounts.asmx/iGld_Age_Profile_Accounts_Sp_Ins";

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
                AgingAccount_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#AgingAccountsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#AgingAccountsForm", "before");
            }
        } 
    );
}
function ShowNewAingAccount(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divAging", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row["ChartQID"];
        var ProfileQID = row["ProfileQID"];
        var AccountQID = row["AccountQID"];
        var AccountQID_Name = row["AccountQID_Name"];
        var IsStoped = row["IsStoped"];
        /*  var Description = row["Description"];
          var CurrencyQID_Name = row["CurrencyQID_Name"];
          var IsActive = row["IsActive"];
          var GenerateUID = row["GenerateUID"];*/
        newrowdetails += '<tr class="align-content-center" id="' + ChartQID + '-tr">';
        newrowdetails += '<tr class="align-content-center" id="' + ProfileQID + '-tr">';
        newrowdetails += '<tr class="align-content-center" id="' + AccountQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + AccountQID + '-NameField">' + AccountQID_Name + '</td>';
        if (IsStoped === 'True') {
            newrowdetails += '<td> <a onclick="" name="' + AccountQID + ',' + IsStoped + '"><i class="fa fa-lock" aria-hidden="true" style="color:red;cursor: pointer;"></i></td">';
        }
        else {
            newrowdetails += '<td> <a onclick="" name="' + AccountQID + ',' + IsStoped + '"><i class="fa fa-unlock" aria-hidden="true" style="color:green; cursor: pointer;"></i></td">';

        }
        newrowdetails += '<td class="text-center">';

        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + AccountQID + '" onclick="" data-target="#delDefModal1" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>'; //end table row
        newrowdetails += '</td>';

        rownumber++;
        newrowdetails += '</tr>';

    }

    $('#tbodyAgingAccounts').prepend(newrowdetails);

}

//update
function AgingAccount_update() {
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
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);

    let ProfileQID = $('#inputhiddenProfile').val();
    argument.push(ProfileQID);

    let AccountQID = jQuery('#selectAccountQID').val();
    argument.push(AccountQID); //iQID 0

    let IsStoped = '';
    if ($("#CheckBoxIsStoped").is(':checked'))
        IsStoped = true;
    else
        IsStoped = false;
    argument.push(IsStoped);


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Age_Profile_Accounts.asmx/iGld_Age_Profile_Accounts_Sp_Upd";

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
                AgingAccount_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#AgingAccountsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#AgingAccountsForm", "before");
            }
        }
    );

}

//delete
function AgingAccount_delete(AccountQID) {
    jQuery('#inputhiddenAccount').val(AccountQID);
}
function AgingAccount_Delete_confirm() {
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

    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//ChartQID

    let ProfileQID = $('#inputhiddenProfile').val();
    argument.push(ProfileQID);//ChartQID     

    let AccountQID = $('#inputhiddenAccount').val();

    argument.push(AccountQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Age_Profile_Accounts.asmx/iGld_Age_Profile_Accounts_Sp_Del";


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
                AgingAccount_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#AgingAccountsForm", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function clearudata() {
    //basictab    
    jQuery('#selectAccountQID').val('');
    $("#CheckBoxIsStoped").prop("checked", false);
}

//init
function InitAgingAccount() {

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
                AgingAccount_Qry();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function selectAccountCommands(action) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadAccountQID").removeClass(["d-none"]);

    if (action !== 'load') {
        $("#loadAccountQID").addClass(["d-none"]);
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
    let ProfileQID = $('#inputhiddenProfile').val();

    let ChartQID = $('#inputhiddenChart').val();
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

    let Where = 'iSub = 0 AND [iQID] NOT IN (SELECT [AccountQID] FROM [iGld].[Age_Profile_Accounts] WHERE [ChartQID] = \'' + ChartQID + '\' AND [ProfileQID] = \'' + ProfileQID + '\')';

    argument.push(Where);//Where
    argument.push('');//Keyword
    argument.push('Order by iuid');//Order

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
                initAccountCommands(response.d);
                $("#loadAccountQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectAccountQID", "after");
            }
        });


}

function initAccountCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupAccountQIDoption').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectAccountQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupAccountQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupAccountQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let AccountQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let Name = row["Name"];
        AccountQIDoption += '<option value="' + iQID + '">' + iUID + ' - ' + Name + '</option>\n';
    }
    jQuery('#optgroupAccountQIDoption').append(AccountQIDoption);
    $("#selectAccountQID").select2();
}


