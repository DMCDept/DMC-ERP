

jQuery(window).ready(
    function () {
        InitProjects();
    }
);

// #region Start Projects_Qry 4 References
function Projects_Qry() {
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
    argument.push('');//iQID

    let Top = "Top " + jQuery('#inputTop').val();
    argument.push(Top);//Top

    argument.push('');//Where
    let Keyword = jQuery('#inputSearch').val();

    argument.push(Keyword);//Keyword

    argument.push('Order By iuid ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Projects.asmx/Projects_Sp_Qry"; //Start Page
    $.ajax(
        {
            type: "POST",
            url: srv,
            data: datastr,
            contentType: "application/json; charset=utf-8",
            dataType: "json",
            async: "true",
            cache: "false",
            success: function (response) {
                ShowProjects(response.d);
                ShowProjectsResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjects", "before");
            }
        });


}
// #endregion

// #region Clear_Qry 4 References in Html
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
    argument.push('');//iQID

    jQuery('#inputTop').val('100');
    argument.push('');//Top

    argument.push('');//Where
    jQuery('#inputSearch').val('');

    argument.push('');//Keyword

    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Projects.asmx/Projects_Sp_Qry";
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
                ShowProjects(response.d);
                ShowProjectsResults(response.d);

            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjects", "before");
            }
        });


}
// #endregion

// #region ShowProjects(result) 2 References
function ShowProjects(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyProjects').html('');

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
        var StartDate = row["StartDate"];
        var PlannedTime = row["PlannedTime"];
        var DatePart = row["DatePart"];
        var OwnerQID = row["OwnerQID"];
        var OwnerQID_Name = row["OwnerQID_Name"];
        var TeamQID = row["TeamQID"];
        var TeamQID_Name = row["TeamQID_Name"];
        var ManagerQID = row["ManagerQID"];
        var ManagerQID_Name = row["ManagerQID_Name"];
        var CurrencyQID = row["CurrencyQID"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];
        var Budget = row["Budget"];
        var EstimatedCost = row["EstimatedCost"];
        var Contract = row["Contract"];
        var ContractDate = row["ContractDate"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + 'Name-Field">' + Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-StartDateField">' + StartDate + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-PlannedTimeField">' + PlannedTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-DatePartField">' + DatePart + '</td>';
        rowdetails += '<td class="align-middle" id ="' + OwnerQID + '-OwnerQID_NameField">' + OwnerQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + TeamQID + '-TeamQID_NameField">' + TeamQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ManagerQID + '-ManagerQID_NameField">' + ManagerQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + CurrencyQID + '-CurrencyQID_NameField">' + CurrencyQID_Name + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-BudgetField">' + Budget + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-EstimatedCostField">' + EstimatedCost + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ContractField">' + Contract + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ContractDateField">' + ContractDate + '</td>';
        rowdetails += '<td class="text-center">';
        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="Projects_View(' + "'ViewCick'" + ', this.name);" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="Projects_View(' + "'DeleteCick'" + ', this.name);" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //  end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyProjects').append(rowdetails);

}
// #endregion

// #region ShowProjectsResults(result) 2 References
function ShowProjectsResults(result) {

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
// #endregion

// #region Save insert or update (inputhiddeniQID) 2 Refereces
function saveOrUpdate() {
    if (jQuery('#inputhiddeniQID').val() == null || jQuery('#inputhiddeniQID').val() == '') {
        saveProjects();
    }
    else {
        Projects_update();
    }
}
// #endregion

// #region Projects_View(event, iQID) 0 Refereces
function Projects_View(event, iQID) {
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

    argument.push(iQID);//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Projects.asmx/Projects_Sp_Qry";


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
                    ViewProjects(response.d);
                }
                if (event === 'DeleteCick') {

                    Projects_delete(iQID);
                }
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjects", "before");
            }
        });


}
// #endregion

// #region ViewProjects(result) 1 Refrences
function ViewProjects(result) {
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
    let StartDate = row["StartDate"];
    let PlannedTime = row["PlannedTime"];
    let DatePart = row["DatePart"];
    let OwnerQID = row["OwnerQID"];
    let OwnerQID_Name = row["OwnerQID_Name"];
    let TeamQID = row["TeamQID"];
    let TeamQID_Name = row["TeamQID_Name"];
    let ManagerQID = row["ManagerQID"];
    let ManagerQID_Name = row["ManagerQID_Name"];
    let CurrencyQID = row["CurrencyQID"];
    let CurrencyQID_Name = row["CurrencyQID_Name"];
    let Budget = row["Budget"];
    let EstimatedCost = row["EstimatedCost"];
    let Contract = row["Contract"];
    let ContractDate = row["ContractDate"];

    let iAccountQID = row["iAccountQID"];
    let iEntry = row["iEntry"];
    let iEntryTime = row["iEntryTime"];
    let iEntrySystem = row["iEntrySystem"];
    let iEntryDevice = row["iEntryDevice"];
    let iModify = row["iModify"];
    let iModifyTime = row["iModifyTime"];
    let iModifySystem = row["iModifySystem"];
    let iModifyDevice = row["iModifyDevice"];


    jQuery('#inputhiddeniQID').val(iQID);
    jQuery('#inputiUID').val(iUID);
    jQuery('#inputName').val(Name);
    jQuery('#inputDescription').val(Description);
    jQuery('#inputStartDate').val(StartDate);
    jQuery('#inputPlannedTime').val(PlannedTime);
    jQuery('#inputDatePart').val(DatePart);


    if (OwnerQID !== '') {
        jQuery('#selectOwnerQID').html('');
        jQuery('#selectOwnerQID').append('<option value="' + OwnerQID + '">' + OwnerQID_Name + '</option>');
        jQuery('#selectOwnerQID').append('<option value="load">Load...</option>');
        $('#selectOwnerQID').val($('#selectOwnerQID option:first').val()).trigger('change');
        $('#selectOwnerQID').val(OwnerQID);//Edited

    }




    if (TeamQID !== '') {
        jQuery('#selectTeamQID').html('');
        jQuery('#selectTeamQID').append('<option value="' + TeamQID + '">' + TeamQID_Name + '</option>');
        jQuery('#selectTeamQID').append('<option value="load">Load...</option>');
        $('#selectTeamQID').val($('#selectTeamQID option:first').val()).trigger('change');
        $('#selectTeamQID').val(TeamQID);//Edited

    }



    if (ManagerQID !== '') {
        jQuery('#selectManagerQID').html('');
        jQuery('#selectManagerQID').append('<option value="' + ManagerQID + '">' + ManagerQID_Name + '</option>');
        jQuery('#selectManagerQID').append('<option value="load">Load...</option>');
        $('#selectManagerQID').val($('#selectManagerQID option:first').val()).trigger('change');
        $('#selectManagerQID').val(ManagerQID);//Edited

    }



    if (CurrencyQID !== '') {
        jQuery('#selectCurrencyQID').html('');
        jQuery('#selectCurrencyQID').append('<option value="' + CurrencyQID + '">' + CurrencyQID_Name + '</option>');
        jQuery('#selectCurrencyQID').append('<option value="load">Load...</option>');
        $('#selectCurrencyQID').val($('#selectCurrencyQID option:first').val()).trigger('change');
        $('#selectCurrencyQID').val(CurrencyQID);//Edited

    }

    //basictab
    jQuery('#inputBudget').val(Budget);
    jQuery('#inputEstimatedCost').val(EstimatedCost);
    jQuery('#inputContract').val(Contract);
    jQuery('#inputContractDate').val(ContractDate);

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
// #endregion

// #region insert Projects_Sp_Ins 1 Refrences
function saveProjects() {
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

    let StartDate = jQuery('#inputStartDate').val();
    argument.push(StartDate); //StartDate

    let PlannedTime = jQuery('#inputPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let OwnerQID = jQuery('#selectOwnerQID').val();
    argument.push(OwnerQID); //OwnerQID

    let TeamQID = jQuery('#selectTeamQID').val();
    argument.push(TeamQID); //TeamQID

    let ManagerQID = jQuery('#selectManagerQID').val();
    argument.push(ManagerQID); //ManagerQID

    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //CurrencyQID

    let Budget = jQuery('#inputBudget').val();
    argument.push(Budget); //Budget

    let EstimatedCost = jQuery('#inputEstimatedCost').val();
    argument.push(EstimatedCost); //EstimatedCost

    let Contract = jQuery('#inputContract').val();
    argument.push(Contract); //Contract

    let ContractDate = jQuery('#inputContractDate').val();
    argument.push(ContractDate); //ContractDate



    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Projects.asmx/Projects_Sp_Ins";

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
                ShowNewProjects(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjects", "before");
            }
        }
    );
}
// #endregion

// #region View after Insert ShowNewProjects(result) 1 Refrences From Insert
function ShowNewProjects(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divProjects", "before");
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
        var StartDate = row["StartDate"];
        var PlannedTime = row["PlannedTime"];
        var DatePart = row["DatePart"];
        var OwnerQID = row["OwnerQID"];
        var OwnerQID_Name = row["OwnerQID_Name"];
        var TeamQID = row["TeamQID"];
        var TeamQID_Name = row["TeamQID_Name"];
        var ManagerQID = row["ManagerQID"];
        var ManagerQID_Name = row["ManagerQID_Name"];
        var CurrencyQID = row["CurrencyQID"];
        var CurrencyQID_Name = row["CurrencyQID_Name"];
        var Budget = row["Budget"];
        var EstimatedCost = row["EstimatedCost"];
        var Contract = row["Contract"];
        var ContractQID_Name = row["ContractQID_Name"];
        var ContractDate = row["ContractDate"];

        newrowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-iUIDField">' + iUID + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + 'Name-Field">' + Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DescriptionField">' + Description + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-StartDateField">' + StartDate + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-PlannedTimeField">' + PlannedTime + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-DatePartField">' + DatePart + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + OwnerQID + '-OwnerQIDField">' + OwnerQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + TeamQID + '-TeamQIDField">' + TeamQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ManagerQID + '-ManagerQIDField">' + ManagerQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + CurrencyQID + '-CurrencyQIDField">' + CurrencyQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-BudgetField">' + Budget + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-EstimatedCostField">' + EstimatedCost + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ContractField">' + Contract + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + iQID + '-ContractDateField">' + ContractDate + '</td>';
        newrowdetails += '<td class="text-center">';
        //table newrow Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + iQID + '" onclick="" data-toggle="modal" data-target=".bs-addDef-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="" data-target="#delDefModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table newrow
        newrowdetails += '</td>';

        newrowdetails += '</tr>';

    }

    $('#tbodyProjects').prepend(newrowdetails);

}
// #endregion

// #region update Projects_update() 1 Refrences
function Projects_update() {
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

    let StartDate = jQuery('#inputStartDate').val();
    argument.push(StartDate); //StartDate

    let PlannedTime = jQuery('#inputPlannedTime').val();
    argument.push(PlannedTime); //PlannedTime

    let DatePart = jQuery('#inputDatePart').val();
    argument.push(DatePart); //DatePart

    let OwnerQID = jQuery('#selectOwnerQID').val();
    argument.push(OwnerQID); //OwnerQID

    let TeamQID = jQuery('#selectTeamQID').val();
    argument.push(TeamQID); //TeamQID

    let ManagerQID = jQuery('#selectManagerQID').val();
    argument.push(ManagerQID); //ManagerQID

    let CurrencyQID = jQuery('#selectCurrencyQID').val();
    argument.push(CurrencyQID); //CurrencyQID

    let Budget = jQuery('#inputBudget').val();
    argument.push(Budget); //Budget

    let EstimatedCost = jQuery('#inputEstimatedCost').val();
    argument.push(EstimatedCost); //EstimatedCost

    let Contract = jQuery('#inputContract').val();
    argument.push(Contract); //Contract

    let ContractDate = jQuery('#inputContractDate').val();
    argument.push(ContractDate); //ContractDate


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Projects.asmx/Projects_Sp_Upd";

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
                Projects_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divProjects", "before");
            }
        }
    );

}
// #endregion

// #region Projects_delete(iQID) 1 References
function Projects_delete(iQID) {
    jQuery('#inputhiddeniQID').val(iQID);
}
// #endregion

// #region Projects_Delete_Confirm() 1 Refrences
function Projects_Delete_Confirm() {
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

    var srv = "/iServices/Core/Prj/Projects.asmx/Projects_Sp_Del";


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
                Projects_Qry();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divSkills", "before");
            }
        });
}

// #endregion

// #region Clear (inputhiddeniQID) 1 Refrences From NewProjects()
function cleardata() {
    $('#inputhiddeniQID').val('');

    //basictab    
    jQuery('#inputiUID').val('');
    jQuery('#inputName').val('');
    jQuery('#inputDescription').val('');
    jQuery('#inputStartDate').val('');
    jQuery('#inputPlannedTime').val('');
    jQuery('#inputDatePart').val('');
    jQuery('#selectOwnerQID').val('');
    jQuery('#selectTeamQID').val('');
    jQuery('#selectManagerQID').val('');
    jQuery('#selectCurrencyQID').val('');
    jQuery('#inputBudget').val('');
    jQuery('#inputEstimatedCost').val('');
    jQuery('#inputContract').val('');
    jQuery('#inputContractDate').val('');
    jQuery('#selectOwnerQID').val('').trigger('change');
    jQuery('#selectTeamQID').val('').trigger('change');
    jQuery('#selectManagerQID').val('').trigger('change');
    jQuery('#selectCurrencyQID').val('').trigger('change');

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
// #endregion

// #region init InitProjects() 1 Reference
function InitProjects() {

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
                Projects_Qry();
            //    NewProjects();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#loginform", "before");
                jQuery('#divShowProgress').remove();
            }
        });
}
// #endregion

// #region NewProjects() Get Contants
function NewProjects() {
    $('#FormLbl').text('Insert & Update');
    cleardata();
    selectOwnerCommands();
    selectTeamCommands();
    selectStakeholdersCommands();
    selectCurrencyCommands();

}
// #endregion

// #region selectOwnerCommands(action) iCnt_Contacts_Sp_Qry 2 Reference
function selectOwnerCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadOwnerQID").removeClass(["d-none"]);

    //if (action !== 'load') {
    //    $("#loadOwnerQID").addClass(["d-none"]);
    //    return;
    //}

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//ContactQID
    argument.push('');//SID
    argument.push('');//TypeQID 
    argument.push('');//TypeQID 
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contacts.asmx/iCnt_Contacts_Sp_Qry";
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
                initOwnerCommands(response.d);
                $("#loadOwnerQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectOwnerQID", "after");
            }
        });


}
// #endregion

// #region initOwnerCommands(result) OwnerQID 1 Reference 
function initOwnerCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupOwnerQIDoption').empty();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectOwnerQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupOwnerQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupOwnerQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let OwnerQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        OwnerQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#selectOwnerQID').append(OwnerQIDoption);
    //$("#selectOwnerQID").select2();
}
// #endregion

// #region selectTeamCommands(action) Teams_Sp_Qry 2 Reference
function selectTeamCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadTeamQID").removeClass(["d-none"]);

    //if (action !== 'load') {
    //    $("#loadTeamQID").addClass(["d-none"]);
    //    return;
    //}

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//TeamQID
    argument.push('');//ManagerQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By Name ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Teams.asmx/Teams_Sp_Qry";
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
                initTeamCommands(response.d);
                $("#loadTeamQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectTeamQID", "after");
            }
        });


}
// #endregion

// #region initTeamCommands(result) TeamQID 1 Reference 
function initTeamCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupTeamQIDoption').empty();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectTeamQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupTeamQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupTeamQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let TeamQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        TeamQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#selectTeamQID').append(TeamQIDoption);
    //$("#selectTeamQID").select2();
}
// #endregion

// #region selectStakeholdersCommands(action) Teams_Sp_Qry 2 Reference
function selectStakeholdersCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadManagerQID").removeClass(["d-none"]);

    //if (action !== 'load') {
    //    $("#loadManagerQID").addClass(["d-none"]);
    //    return;
    //}

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Prj/Stakeholders.asmx/Stakeholders_Sp_Qry";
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
                initStakeholdersCommands(response.d);
                $("#loadManagerQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectManagerQID", "after");
            }
        });


}
// #endregion

// #region initStakeholdersCommands(result) ManagerQID 1 Reference 
function initStakeholdersCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupManagerQIDoption').empty();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectManagerQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupManagerQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupManagerQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let ManagerQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        let ContactQID_Name = row["ContactQID_Name"];
        let iUID = row["iUID"];
        ManagerQIDoption += '<option value="' + iQID + '">' + iUID + ' - ' + ContactQID_Name + '</option>\n';
    }
    jQuery('#selectManagerQID').append(ManagerQIDoption);
    //$("#selectManagerQID").select2();
}
// #endregion

// #region selectCurrencyCommands(action) Currency_Sp_Qry 2 Reference
function selectCurrencyCommands() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#loadCurrencyQID").removeClass(["d-none"]);

    //if (action !== 'load') {
    //    $("#loadManagerQID").addClass(["d-none"]);
    //    return;
    //}

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    argument.push('');//iQID
    argument.push('');//Country
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('Order By iUID ASC');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Bas/Currencies.asmx/iBas_Currencies_Sp_Qry";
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
                initCurrencyCommands(response.d);
                $("#loadCurrencyQID").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#selectCurrencyQID", "after");
            }
        });


}
// #endregion

// #region initCurrencyCommands(result) CurrencyQID 1 Reference 
function initCurrencyCommands(result) {

    var rows = JSON.parse(result);
    var msg = rows.iMessage;
    var cls = rows.iClass;

    jQuery('#optgroupCurrencyQIDoption').empty();

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#selectCurrencyQID", "after");
        return;
    }


    if (rows.iData.length === 0) {
        jQuery('#optgroupCurrencyQIDoption').append('<option value="">No Data To Provide</option>');
        jQuery('#optgroupCurrencyQIDoption').append('<option value="load">Reload</option>');
        return;
    }

    let CurrencyQIDoption = '';
    for (z = 0; z < rows.iData.length; ++z) {
        let row = rows.iData[z];
        let iQID = row["iQID"];
        let Name = row["Name"];
        CurrencyQIDoption += '<option value="' + iQID + '">' + Name + '</option>\n';
    }
    jQuery('#selectCurrencyQID').append(CurrencyQIDoption);
    //$("#selectCurrencyQID").select2();
}
// #endregion