//Save
function Contact_Addresses_Save() {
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

    let ContactQID = jQuery('#SelectContact').val();
    let SID = $('#inputhiddenContact_Address').val();
    let event = '';

    if (SID === '') {
        argument.push(ContactQID);//ContactQID   0
        argument.push('');//SID   1
        event = 'Insert';
    }
    else {
        argument.push(ContactQID);//ContactQID  0
        argument.push(ContactQID);//ContactQIDOld 1
        argument.push(SID);//SID  2
        argument.push(SID);//SIDOld 3
        event = 'Update';
    }
    var standardDiv = jQuery('#AddressDataTabStandard');
    
    let TypeQID = jQuery('#SelectType').val();
    argument.push(TypeQID); //TypeQID 4

    let AddressData = standardDiv.find('#inputAddressData').val();
    argument.push(AddressData);//AddressData    5

    let Order = jQuery('#inputOrder').val();
    argument.push(Order);//Order    6

    let ZoneQID = jQuery('#SelectZone').val();
    argument.push(ZoneQID); //ZoneQID 7

    let IsDefault = '';
    if ($("#checkboxIsDefaultAddress").is(':checked'))
        IsDefault = true;
    else
        IsDefault = false;
    argument.push(IsDefault);//IsDefault    8

    let IsDeleted = '';
    if ($("#checkboxIsDeletedAddress").is(':checked'))
        IsDeleted = true;
    else
        IsDeleted = false;
    argument.push(IsDeleted);//IsDeleted    9

    var Notes = standardDiv.find('#textareaAddressNotes').val();
    argument.push(Notes);//Notes     10  

    argument.push('');//iModify     11


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "";

    if (SID === '') {
        srv = "/iServices/Core/Cnt/Contact_Addresses.asmx/iCnt_Contact_Addresses_Sp_Ins";
    }
    else {
        srv = "/iServices/Core/Cnt/Contact_Addresses.asmx/iCnt_Contact_Addresses_Sp_Upd";
    }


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
               // saveTableLocalizations(response.d);
                if (SID === '') ShowNewContact_Address(response.d);
                else UpdateContact_AddressRow(response.d);
                clearAddressForm();
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

function ShowNewContact_Address(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }


    var rownumber = '*';

    var newrowdetails = '';

    formLbl = "$('#AddressFormLbl').text('Update');";

    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var TypeQID = row["TypeQID"];
        var ZoneQID = row["ZoneQID"];
        var Data = row["Data"];
        var TypeQID_Name = row["TypeQID_Name"];
        var ZoneQID_Name = row["ZoneQID_Name"];

        newrowdetails += '<tr class="align-content-center bg-info text-white"  id="' + ContactQID + '-' + SID + '-Addresstr">';
        newrowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-AddressDataField">' + Data + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-TypeQID_NameAddressField">' + TypeQID_Name + '</td>';
        newrowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-ZoneQID_NameAddressField">' + ZoneQID_Name + '</td>';
                      
        newrowdetails += '<td>';
        //table row Controls
        newrowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Addresses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addAddress-modal-lg"><i class="ti-pencil-alt"></i></a>';
        newrowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Addresses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delAddressModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        newrowdetails += '</td>';
        newrowdetails += '</tr>';

    }

    $('#tbodyContact_Address').prepend(newrowdetails);

}

function UpdateContact_AddressRow(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var row = rows.iData[0];
    var ContactQID = row["ContactQID"];
    var SID = row["SID"];
    var TypeQID = row["TypeQID"];
    var ZoneQID = row["ZoneQID"];
    var Data = row["Data"];
    var TypeQID_Name = row["TypeQID_Name"];
    var ZoneQID_Name = row["ZoneQID_Name"];
    var UpdRow = jQuery('#' + ContactQID + '-' + SID + '-Addresstr');
    
    UpdRow.find('#' + ContactQID + '-' + SID + '-AddressDataField').text(Data);
    UpdRow.find('#' + ContactQID + '-' + SID + '-TypeQID_NameAddressField').text(TypeQID_Name);
    UpdRow.find('#' + ContactQID + '-' + SID + '-ZoneQID_NameAddressField').text(ZoneQID_Name);
}

function saveTableLocalizations(result) {
    var rows = JSON.parse(result);


    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var ContactQID = $('#SelectContact').val();
    var SID = $('#inputhiddenContact_Address').val();

    var keysArgu = [ContactQID, SID];

    let Key1St = keysArgu[0];
    let Key4Th = keysArgu[1];

    var langArgu = [];

    let ObjectName = '[iCnt].[Contact_Addresses]';
    langArgu.push(ObjectName);//SID

    let Keys = '';
    Keys = 'ContactQID=' + Key1St + '|' + '' + '|' + '' +  '|' +Key4Th;
    langArgu.push(Keys);//

   
    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName.toLowerCase() + 'DataTab');

        var LangAddressData = langDiv.find('#inputAddressData').val();
        var LangNotes = langDiv.find('#textareaAddressNotes').val();


        let Langs = 'Langs:' + NodeName;
        langArgu.push(Langs);//

       
        if (LangAddressData !== '') {
            Field = 'AddressData|' + LangAddressData;
            langArgu.push(Field);
        }
        if (LangNotes !== '') {
            Field = 'Notes|' + LangNotes;
            langArgu.push(Field);
        }

    }

    var data = { Credential: arr, Data: langArgu };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Lang/TableLocalizations.asmx/Save";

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
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });
}

//Delete
function Contact_Addresses_Delete() {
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


    let ContactQID = jQuery('#SelectContact').val();
    let SID = $('#inputhiddenContact_Address').val();


    argument.push(ContactQID);//ContactQID 
    argument.push(SID);//SID  
    argument.push(''); //iDeleteRelatedData
    argument.push(''); //iReference


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Cnt/Contact_Addresses.asmx/iCnt_Contact_Addresses_Sp_Del";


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
                jQuery('#' + ContactQID + '-' + SID + '-Addresstr').remove();
                $('#inputhiddenContact_Address').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#divContact_Details", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });

}

function DeleteContact_Address(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

    let ContactQID = row["ContactQID"];
    let SID = row["SID"];
    $('#inputhiddenContact_Address').val(SID);

}

//Qry
function Contact_Addresses_Qry() {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    $("#Contact_AddressLoad").removeClass(["d-none"]);

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];
    let ContactQID = jQuery('#SelectContact').val();
    argument.push(ContactQID);//ContactQID 
    argument.push('');//SID 
    argument.push('');//TypeQID 
    argument.push('');//ZoneQID 
    let Top = 'Top ' + jQuery('#inputTopAddresses').val();
    argument.push(Top);//Top
    argument.push('');//Where
    let Keyword = jQuery('#inputSearchAddresses').val();
    argument.push("%" + Keyword + "%");//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Addresses.asmx/iCnt_Contact_Addresses_Sp_Qry";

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
                ShowContact_AddressResults(response.d);
                ShowContact_Address(response.d);
                $("#Contact_AddressLoad").addClass(["d-none"]);
                selectTypeCommands();
                selectZoneCommands();
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ShowContact_AddressResults(result) {

    var rows = JSON.parse(result);
    var Records = jQuery('#btnRecordsNoAddress').html();
    jQuery('#btnRecordsNoAddress').html('');
    var Result = jQuery('#btnResultOfRecordsAddress').html();
    jQuery('#btnResultOfRecordsAddress').html('');

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    var tRecords = rows.RecordsNo;
    var tResult = rows.ResultOfRecords;

    $('#btnRecordsNoAddress').append(tRecords);
    $('#btnResultOfRecordsAddress').append(tResult);

}

function ShowContact_Address(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyContact_Address').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }
    formLbl = "$('#AddressFormLbl').text('Update');";

    var rownumber = 1;

    var rowdetails = '';
    for (c = 0; c < rows.iData.length; ++c) {

        var row = rows.iData[c];
        var ContactQID = row["ContactQID"];
        var SID = row["SID"];
        var TypeQID = row["TypeQID"];
        var ZoneQID = row["ZoneQID"];
        var Data = row["Data"];
        var TypeQID_Name = row["TypeQID_Name"];
        var ZoneQID_Name = row["ZoneQID_Name"];


        rowdetails += '<tr class="align-content-center" id="' + ContactQID + '-' + SID + '-Addresstr">';
        rowdetails += '<td class="text-nowrap text-center align-middle" scope="row">' + rownumber + '</td>';

        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-AddressDataField">' + Data + '</td>';
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-TypeQID_NameAddressField">' + TypeQID_Name + '</td>';       
        rowdetails += '<td class="align-middle" id ="' + ContactQID + '-' + SID + '-ZoneQID_NameAddressField">' + ZoneQID_Name + '</td>';       
        rowdetails += '<td>';

        //table row Controls
        rowdetails += '<a class="btn btn-info waves-effect waves-light btn-sm btn-circle m-2" name="' + ContactQID + ',' + SID + '" onclick="Contact_Addresses_View(' + "'ViewCick'" + ', this.name);' + formLbl + '" data-toggle="modal" data-target=".bs-addAddress-modal-lg"><i class="ti-pencil-alt"></i></a>';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + ContactQID + ',' + SID + '" onclick="Contact_Addresses_View(' + "'DeleteCick'" + ', this.name);" data-target="#delAddressModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        //end table row
        rowdetails += '</td>';

        rownumber++;
        rowdetails += '</tr>';
    }
    $('#tbodyContact_Address').append(rowdetails);

}

//View
function Contact_Addresses_View(event, Argu) {
    jQuery('#divMessage').remove();
    jQuery('#divShowProgress').remove();

    var Argus = Argu.split(',', 2);
    let ContactQID = Argus[0];
    let SID = Argus[1];

    let cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);
    var arr = [];
    arr.push(cred.h);
    arr.push(cred.m);
    arr.push(cred.u);

    var argument = [];

    argument.push(ContactQID);//ContactQID
    argument.push(SID);//SID
    argument.push('');//TypeQID 
    argument.push('');//ZoneQID 
    //let Top = 'Top 1';
    argument.push('');//Top
    argument.push('');//Where
    argument.push('');//Keyword
    argument.push('');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Cnt/Contact_Addresses.asmx/iCnt_Contact_Addresses_Sp_Qry";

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
                    ViewContact_Address(response.d);
                    ViewAddressSelectCommands(response.d);
                    //viewTableLocalizations(response.d);
                }
                if (event === 'DeleteCick')
                    DeleteContact_Address(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#divContact_Details", "before");
            }
        });


}

function ViewContact_Address(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);

      
    var ContactQID = row["ContactQID"];
    var SID = row["SID"];
    var TypeQID = row["TypeQID"];
    var AddressData = row["Data"];
    var Order = row["Order"];
    var ZoneQID = row["ZoneQID"];
    var IsDefault = row["IsDefault"];
    var IsDeleted = row["IsDeleted"];
    var Notes = row["Notes"];
    var iAccountQID = row["iAccountQID"];
    var ContactQID_Name = row["ContactQID_Name"];
    var TypeQID_Name = row["TypeQID_Name"];
    var ZoneQID_Name = row["ZoneQID_Name"];
    var iEntry = row["iEntry"];
    var iEntryTime = row["iEntryTime"];
    var iEntrySystem = row["iEntrySystem"];
    var iEntryDevice = row["iEntryDevice"];
    var iModify = row["iModify"];
    var iModifyTime = row["iModifyTime"];
    var iModifySystem = row["iModifySystem"];
    var iModifyDevice = row["iModifyDevice"];

    $('#inputhiddenContact_Address').val(SID);   

    var standardDiv = jQuery('#AddressDataTabStandard');
    var basicDiv = jQuery('#basicCertificatetab');

    //basicCertificatetab   
    basicDiv.find('#inputOrder').val(Order);
    standardDiv.find('#inputAddressData').val(AddressData);
    standardDiv.find('#textareaAddressNotes').val(Notes);
    if (IsDefault === true || IsDefault === 'True')
        $("#checkboxIsDefault").prop("checked", true);
    else
        $("#checkboxIsDefault").prop("checked", false);
    if (IsDeleted === true || IsDeleted === 'True')
        $("#checkboxIsDeleted").prop("checked", true);
    else
        $("#checkboxIsDeleted").prop("checked", false);

    //systemtab
    jQuery('#labelSIDAddress').text(SID);
    jQuery('#labelTypeQIDAddress').text(TypeQID);
    jQuery('#labelZoneQIDAddress').text(ZoneQID);
    
    //trackingtab
    jQuery('#labeliAccountQIDAddress').text(iAccountQID);
    jQuery('#labeliEntryAddress').text(iEntry);
    jQuery('#labeliEntryTimeAddress').text(iEntryTime);
    jQuery('#labeliEntrySystemAddress').text(iEntrySystem);
    jQuery('#labeliEntryDeviceAddress').text(iEntryDevice);
    jQuery('#labeliModifyAddress').text(iModify);
    jQuery('#labeliModifyTimeAddress').text(iModifyTime);
    jQuery('#labeliModifySystemAddress').text(iModifySystem);
    jQuery('#labeliModifyDeviceAddress').text(iModifyDevice);

}

function ViewAddressSelectCommands(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let stringRow = JSON.stringify(rows.iData[0]);
    let row = JSON.parse(stringRow);


    var TypeQID = row["TypeQID"];
    var TypeQID_Name = row["TypeQID_Name"];
    var ZoneQID = row["ZoneQID"];
    var ZoneQID_Name = row["ZoneQID_Name"];

        
        let typesoption = '<optgroup id="optgroupSelectedtypesoptions" label="Selected Type">\n';
        typesoption += '<option value="' + TypeQID + '">' + TypeQID_Name + '</option>\n';
        typesoption += '</optgroup>';
        jQuery('#SelectType').prepend(typesoption);
        jQuery('#SelectType').val(TypeQID);
        $("#SelectType").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
    
       
        let zonesoption = '<optgroup id="optgroupSelectedzonesoptions" label="Selected Zone">\n';
        zonesoption += '<option value="' + ZoneQID + '">' + ZoneQID_Name + '</option>\n';
        zonesoption += '</optgroup>';
        jQuery('#SelectZone').prepend(zonesoption);
        jQuery('#SelectZone').val(ZoneQID);
        $("#SelectZone").select2().on('select2:select', function (evt) {
            $(this).attr("title", $(this).val());
        });
      
}

function viewTableLocalizations(result) {

    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;


    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#divContact_Details", "before");
        return;
    }

    let ContactQID = $('#SelectContact').val();
    let SID = $('#inputhiddenContact_Address').val();
    let ObjectName = '[iCnt].[Contact_Addresses]';



    for (ll = 0; ll < rows.iDataLocalize.length; ++ll) {

        var row = rows.iDataLocalize[ll];
        //var iQID = row["iQID"];
        //var ObjectName = row["ObjectName"];
        //var Key1St = row["Key1St"];
        //var Key2Nd = row["Key2Nd"];
        //var Key3Rd = row["Key3Rd"];
        //var Key4Th = row["Key4Th"];
        //var KeyOther = row["KeyOther"];
        var ColumnName = row["ColumnName"];
        var DataText = row["DataText"];
        var LanguageCultureQID_iUID = row["LanguageCultureQID_iUID"];

        var langDiv = jQuery('#' + LanguageCultureQID_iUID.toLowerCase() + 'DataTab');


        if (ColumnName === 'AddressData')
            langDiv.find('#inputAddressData').val(DataText);

        if (ColumnName === 'Notes')
            langDiv.find('#textareaAddressNotes').val(DataText);
    }


}

//Clear
function clearAddressForm() {
    $('#inputOrder').val(''); 

    $("#checkboxIsDefaultAddress").prop("checked", false);
    $("#checkboxIsDeletedAddress").prop("checked", false);

    jQuery('#SelectType').val('');
    $("#SelectType").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedtypesoptions").remove();

    jQuery('#SelectZone').val('');
    $("#SelectZone").select2().on('select2:select', function (evt) {
        $(this).attr("title", $(this).val());
    });
    $("#optgroupSelectedzonesoptions").remove();
   
         
    var standardDiv = jQuery('#AddressDataTabStandard');
    standardDiv.find('#inputAddressData').val(''); 
    standardDiv.find('#textareaAddressNotes').val("");

    var LangD = jQuery('#inputhiddenLangs').val();
    var LangRows = LangD.split(',');

    for (il = 0; il < LangRows.length; ++il) {

        var NodeName = LangRows[il];

        var langDiv = jQuery('#' + NodeName + 'DataTab');
        langDiv.find('#inputAddressData').val('');
        langDiv.find('#textareaAddressNotes').val('');

    }
    $('#inputhiddenContact_Address').val('');
}
