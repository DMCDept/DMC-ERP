jQuery(window).ready(
    function () {
        InitAccount_Categorie();
    }
);

//Qry
function Account_Categorie_Qry() {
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
    if (ChartQID === '')
        return;

    argument.push('');// iQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    argument.push('');//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Categories.asmx/iGld_Account_Categories_Qry";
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
                ShowAccount_Categorie(response.d);
                ShowAccount_CategorieResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAccount_Categorie", "before");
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
    $('#inputhiddenChart').val($('#selectChartQID').val());
    let ChartQID = $('#inputhiddenChart').val();
    argument.push(ChartQID);//
    if (ChartQID === '')
        return;
    argument.push('');// iQID
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Categories.asmx/iGld_Account_Categories_Qry";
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
                ShowAccount_Categorie(response.d);
                ShowAccount_CategorieResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAccount_Categorie", "before");
            }
        });


}

function ShowAccount_Categorie(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyAccount_Categories').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];
        /* var CurrencyQID_Name = row["CurrencyQID_Name"];
        var IsActive = row["IsActive"];
        var GenerateUID = row["GenerateUID"];*/
        rowdetails += '<tr class="align-content-center" id="' + ChartQID + '-tr">';
        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
       /*  rowdetails += '<td class="align-middle" id ="' + iQID + '-CurrencyQIDField">' + CurrencyQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsActiveField">' + IsActive + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-GenerateUIDField">' + GenerateUID + '</td>';*/
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Account_Categorie_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Account_Categorie_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyAccount_Categories').append(rowdetails);

}
function ShowAccount_CategorieResults(result) {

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
        saveAccount_Categorie();
    }
    else {
        Account_Categorie_update();
    }
}

//view
function Account_Categorie_View(event,iQID ) {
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
    argument.push(iQID);//IQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Categories.asmx/iGld_Account_Categories_Qry";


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
                    ViewAccount_Categorie(response.d);
                }
                if (event === 'DeleteCick') {
                    Account_Categorie_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAccount_Categorie", "before");
            }
        });


}
function ViewAccount_Categorie(result) {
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
    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let CategoryQID = row["CategoryQID"];
    let CategoryQID_Name = row["CategoryQID_Name"];
    let iLevel = row["iLevel"];
    let iSub = row["iSub"];
    let iPath = row["iPath"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    $('#inputhiddenChart').val(ChartQID);
    $('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputDescription').val(Description);
    if (CategoryQID !== '') {

        jQuery('#optgroupCategoryQIDoption').html('');
        jQuery('#optgroupCategoryQIDoption').append('<option value="' + CategoryQID + '">' + CategoryQID_Name + '</option>');
        jQuery('#selectCategoryQID').val(CategoryQID);
    }
    jQuery('#inputiLevel').val(iLevel);
    jQuery('#inputiSub').val(iSub);
    jQuery('#inputiPath').val(iPath);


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
function saveAccount_Categorie() {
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

    if (ChartQID === '')
        return;

    argument.push(''); //iQID

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description


    let CategoryQID = jQuery('#selectCategoryQID').val();
    argument.push(CategoryQID); 

    let iLevel = jQuery('#inputiLevel').val();
    argument.push(iLevel); //TypeQID

    let iSub = jQuery('#inputiSub').val();
    argument.push(iSub); //Validator

    let iPath = jQuery('#inputiPath').val();
    argument.push(iPath); //Validator



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Categories.asmx/iGld_Account_Categories_Ins";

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
                ShowNewAccount_Categorie(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAccount_Categorie", "before");
            }
        }
    );
}
function ShowNewAccount_Categorie(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divAccount_Categorie", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ChartQID = row["ChartQID"];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Name"];
        newrowdetails += '<tr class="align-content-center" id="' + ChartQID + '-tr">';
        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="newrow">*</td>';

        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Description + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyAccount_Categories').prepend(newrowdetails);

}

//update
function Account_Categorie_update() {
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

    let iQID = jQuery('#inputhiddeniQID').val();
    argument.push(iQID); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description

    let CategoryQID = jQuery('#selectCategoryQID').val();
    argument.push(CategoryQID);

    let iLevel = jQuery('#inputiLevel').val();
    argument.push(iLevel); //TypeQID

    let iSub = jQuery('#inputiSub').val();
    argument.push(iSub); //Validator

    let iPath = jQuery('#inputiPath').val();
    argument.push(iPath); //Validator

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Account_Categories.asmx/iGld_Account_Categories_Upd";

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
                Account_Categorie_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAccount_Categorie", "before");
            }
        }
    );

}

//delete
function Account_Categorie_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Account_Categorie_Delete_confirm() {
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

    let iQID = $('#inputhiddeniQID').val();

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Gld/Account_Categories.asmx/iGld_Account_Categories_Del";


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
                Account_Categorie_Qry();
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
function InitAccount_Categorie() {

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
                selectChartCommands();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewAccount_Categories() {
    $('#FormLbl').text('Insert & Update');
    jQuery('#inputhiddenChart').val($('#selectChartQID').val());
    cleardata();    
}


function selectChartCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();
    
    $("#loadChartQID").removeClass(["d-none"]);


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
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Gld/Charts.asmx/iGld_Charts_Sp_Qry";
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
                initChartCommands(response.d);
                $("#loadChartQID").addClass(["d-none"]);
                Account_Categorie_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectChartQID", "after");
            }
        });


}

function initChartCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#selectChartQID').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectChartQID", "after");
        return;
    }

   
    if (rows.iData.length === 0) {
        jQuery('#selectChartQID').append('<option value="">No Data To Provide</option>');
        return;
    }


    let ChartQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        ChartQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#selectChartQID').append(ChartQIDoption);
    $("#selectChartQID").val($("#selectChartQID option:first").val());
    $("#inputhiddenChart").val($("#selectChartQID option:first").val());
    


}
