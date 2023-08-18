/*   if (iQID !== '') {
jQuery('#optgroupUserQIDoption').html('');
jQuery('#optgroupUserQIDoption').append('<option value="' + iQID + '">' + Name + '</option>');
$('#inputhiddeniQID').val(iQID);
    selectUserCommands();

    }*/

jQuery(window).ready(
    function () {
        InitUser();
    }
);

//Qry
function User_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    let arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);


    let argument = [];

    argument.push('');

    let IsApproved = $('#IsApproved').val();
    argument.push(IsApproved);  
    
    let IsLockedOut = $('#IsLockedOut').val();
    argument.push(IsLockedOut);

    let IsOnline = $('#IsOnline').val();
    argument.push(IsOnline);

    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Security/Users.asmx/aspnet_Users_Qry";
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
                ShowUser(response.d);
                ShowUserResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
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

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Security/Users.asmx/aspnet_Users_Qry";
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
                ShowUser(response.d);
                ShowUserResults(response.d)
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        });


}

function ShowUser(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyUsers').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var UserName = row["UserName"];
        var LastActivityDate = row["LastActivityDate"];
        var IsApproved = row["IsApproved"];
        var IsLockedOut = row["IsLockedOut"];
        var IsOnline = row["IsOnline"];

        rowdetails += '<tr class="align-content-center" id="' + UserName + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" scope="row">' + UserName + '</td>';
        rowdetails += '<td class="align-middle" id ="' + UserName + '-iUIDField">' + LastActivityDate + '</td>';
        let x = 'test';
        if (IsApproved === 'True') {
            rowdetails += '<td><a onclick="User_IsApproved_Upd(this.name)" name="' + UserName + '"> <i class="fa fa-check" aria-hidden="true" style="color:green;cursor: pointer;"></i></a></td">';
            
        }
        else {
            rowdetails += '<td><a onclick="User_IsApproved_Upd(this.name)" name="' + UserName + '"> <i class="fa fa-times" aria-hidden="true" style="color:red;cursor: pointer;"></i></a></td">';

        }


        if (IsLockedOut === 'True') {
            rowdetails += '<td> <a onclick="User_LockedOut_Upd(this.name)" name="' + UserName + '"><i class="fa fa-lock" aria-hidden="true" style="color:red;cursor: pointer;"></i></td">';


        }
        else {
            rowdetails += '<td> <a onclick="User_LockedOut_Upd(this.name)" name="' + UserName + '"><i class="fa fa-unlock" aria-hidden="true" style="color:green; cursor: pointer;"></i></td">';

        }


        if (IsOnline === 'True') {
            rowdetails += '<td> <i onclick="Test(this.name);" class="fa fa-circle" aria-hidden="true" style="color:green;"cursor: pointer;" name="' + UserName + '></i></td">';

        }
        else {
            rowdetails += '<td> <i onclick="Test(this.name);" class="fa fa-circle" aria-hidden="true" style="color:red;" cursor: pointer;" name="' + UserName + '></i></td">';

        }
        rowdetails += '<td><a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + UserName + '" onclick="User_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a></td>';

        rowdetails += '</td>';

        //table row Controls
        //end table row
        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyUsers').append(rowdetails);

}

function User_IsApproved_Upd(name) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

   

    let argument = [];

   
    argument.push(name); //userName

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Security/Users.asmx/aspnet_IsApproved_Upd";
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
                User_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        });


}



function User_LockedOut_Upd(name) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);



    let argument = [];


    argument.push(name); //userName

    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Security/Users.asmx/aspnet_IsLockedOut_Upd";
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
                User_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        });


}

function User_Password_Upd() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);



    let argument = [];

    let Name = $('#inputReUserName').val();
    argument.push(Name); //userName

    let NewPassword = $('#inputNewPassword').val();
    argument.push(NewPassword);

    let ReNewPassword = $('#inputReNewPassword').val();
    argument.push(ReNewPassword);


    let data = { Credential: arr, Data: argument };
    let datastr = JSON.stringify(data);
    let srv = "/iServices/Security/Users.asmx/aspnet_Password_Upd";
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
                User_Qry();
                alert(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        });


}

    
function ShowUserResults(result) {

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
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var tRecordsNo = rows.TotalRecordsNo;
    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;


    $('#btnTotalRecordsNo').append(tRecordsNo);
    $('#btnRecordsNo').append(tRecords);
    $('#btnResultOfRecords').append(tResult);

}

//isert or update 
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveUser();
    }
    else {
        User_update();
    }
}

//view
function User_View(event, UserName) {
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


    argument.push(UserName);//username


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Security/Users.asmx/aspnet_Details_Qry";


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
                    ViewUser(response.d);
                }
                //if (event === 'DeleteCick') {
                //    User_delete(iQID);
                //}
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        });


}
function ViewUser(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let UserName = row["UserName"];
    let PasswordQuestion = row["PasswordQuestion"];
    let Email = row["Email"];
    let ProviderName = row["ProviderName"];
    let Comment = row["Comment"];

    let LastLockoutDate = row["LastLockoutDate"];
    let LastLoginDate = row["LastLoginDate"];

    let CreationDate = row["CreationDate"];
    let LastPasswordChangedDate = row["LastPasswordChangedDate"];



    
    //basictab    
    jQuery('#inputName').val(UserName);
    jQuery('#inputReUserName').val(UserName);
    
    jQuery('#inputPasswordQuestion').val(PasswordQuestion);
    jQuery('#inputEmail').val(Email);

    
    
    jQuery('#inputProviderName').val(ProviderName);
    jQuery('#inputComment').val(Comment);
    jQuery('#inputLastLockoutDate').val(LastLockoutDate);
    jQuery('#inputLastLoginDate').val(LastLoginDate);
    jQuery('#inputCreationDate').val(CreationDate);
    jQuery('#inputLastPasswordChangedDate').val(LastPasswordChangedDate);


}

//insert
function saveUser() {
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
    var srv = "/iServices/Core/Gld/Users.asmx/iGld_Users_Sp_Ins";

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
                ShowNewUser(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        }
    );
}
function ShowNewUser(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divUsers", "before");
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

    $('#tbodyUsers').prepend(newrowdetails);

}

//update
function User_update() {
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
    var srv = "/iServices/Core/Gld/Users.asmx/iGld_Users_Sp_Upd";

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
                User_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divUser", "before");
            }
        }
    );

}

//delete
function User_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function User_Delete_confirm() {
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

    var srv = "/iServices/Core/Gld/Users.asmx/iGld_Users_Sp_Del";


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
                User_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

//clear
function cleardata() {
    $('#inputName').val('');
    jQuery('#inputPasswordQuestion').val('');
    jQuery('#inputProviderName').val('');
    jQuery('#inputComment').val('');
    jQuery('#inputEmail').val('');
    jQuery('#inputLastLockoutDate').val('');
    jQuery('#inputLastLoginDate').val('');
    jQuery('#inputCreationDate').val('');
    jQuery('#inputLastPasswordChangedDate').val('');
    jQuery('#inputNewPassword').val('');
    jQuery('#inputReNewPassword').val('');




   
}

//init
function InitUser() {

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
                User_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

