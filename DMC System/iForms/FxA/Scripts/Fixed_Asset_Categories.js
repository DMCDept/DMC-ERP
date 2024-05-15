jQuery(window).ready(
    function () {
        InitFixed_Asset_Categories();
    }
);

//Qry
function Fixed_Asset_Categories_Qry() {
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

    

    argument.push('');// iQID
    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();
    argument.push(Keyword);//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order
    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Categories.asmx/iFxA_Fixed_Asset_Categories_Sp_Qry";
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
                ShowFixed_Asset_Categories(response.d);
                ShowFixed_Asset_CategoriesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalytical", "before");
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
    
    argument.push('');// iQID
    jQuery('#inputTop').val('100');
    argument.push('');//Top
    argument.push('');//Where
    jQuery('#inputSearch').val('');
    argument.push('');//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Categories.asmx/iFxA_Fixed_Asset_Categories_Sp_Qry";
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
                ShowFixed_Asset_Categories(response.d);
                ShowFixed_Asset_CategoriesResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalytical", "before");
            }
        });


}

function ShowFixed_Asset_Categories(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyFixed_Asset_Categories').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkills", "before");
        return;
    }

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var iQID = row["iQID"];
        var iUID = row["iUID"];
        var Name = row["Name"];
        var Description = row["Description"];
        
      /*  var Description = row["Description"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];
        var IsActive = row["IsActive"];
        var GenerateUID = row["GenerateUID"];*/
        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Description + '</td>';

/*        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-CurrencyQIDField">' + CurrencyQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-IsActiveField">' + IsActive + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-GenerateUIDField">' + GenerateUID + '</td>';*/
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Fixed_Asset_Categories_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Fixed_Asset_Categories_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyFixed_Asset_Categories').append(rowdetails);

}
function ShowFixed_Asset_CategoriesResults(result) {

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
    if (faltyValue(jQuery('#inputhiddeniQID').val())) {
        saveFixed_Asset_Categories();
    }
    else {
        Fixed_Asset_Categories_update();
    }
}

//view
function Fixed_Asset_Categories_View(event,iQID ) {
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


    argument.push(iQID);// iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    var Order = 'Order By [IUID]';
    argument.push(Order);//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Categories.asmx/iFxA_Fixed_Asset_Categories_Sp_Qry";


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
                    ViewFixed_Asset_Categories(response.d);
                }
                if (event === 'DeleteCick') {
                    Fixed_Asset_Categories_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        });


}
function ViewFixed_Asset_Categories(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divSkillTypes", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    let iQID = row["iQID"];
    let iUID = row["iUID"];
    let Name = row["Name"];
    let Description = row["Description"];
    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];
    let iAccountQID_Name = row["iAccountQID_Name"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];

    
    $('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputDescription').val(Description);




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
function saveFixed_Asset_Categories() {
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

   

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Categories.asmx/iFxA_Fixed_Asset_Categories_Sp_Ins";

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
                ShowNewFixed_Asset_Categories(response.d);
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divFixed_Asset_Categories_Grid", "before");

                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        }
    );
}
function ShowNewFixed_Asset_Categories(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divAnalytical", "before");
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
        
        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-NameField">' + Description + '</td>';
        newrowdetails += '<td class="text-center">';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Fixed_Asset_Categories_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Fixed_Asset_Categories_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';

        rownumber++;
        newrowdetails += '</tr>';
    }
    $('#tbodyFixed_Asset_Categories').append(newrowdetails);

}

//update
function Fixed_Asset_Categories_update() {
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

    let iQID = jQuery('#inputhiddeniQID').val();
    argument.push(iQID); //iQID 0
    argument.push(iQID); //iQID 0

    let iUID = jQuery('#inputiUID').val();
    argument.push(iUID); //iUID

    let Name = jQuery('#inputName').val();
    argument.push(Name); //Name

    let Description = jQuery('#inputDescription').val();
    argument.push(Description); //Description


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/FxA/Fixed_Asset_Categories.asmx/iFxA_Fixed_Asset_Categories_Sp_Upd";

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
                Fixed_Asset_Categories_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divFixed_Asset_Categories_Grid", "before");

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divAnalatycal", "before");
            }
        }
    );

}

//delete
function Fixed_Asset_Categories_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
function Fixed_Asset_Categories_Delete_confirm() {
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

    argument.push(iQID);//iQID     
    argument.push('');//iDeleteRelatedData
    argument.push('');//iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/FxA/Fixed_Asset_Categories.asmx/iFxA_Fixed_Asset_Categories_Sp_Del";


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
                Fixed_Asset_Categories_Qry();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divFixed_Asset_Categories_Grid", "before");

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
function InitFixed_Asset_Categories() {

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
                Fixed_Asset_Categories_Qry();
                
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}

function NewFixed_Asset_Categories() {
    $('#FormLbl').text('Insert & Update');
    //jQuery('#inputhiddenChart').val($('#selectChartQID').val());
    //selectCurrencyCommands();
    cleardata();    
}


