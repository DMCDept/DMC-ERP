let ArchiveFiles = [];
let SeletedFiles = [];

jQuery(window).ready(
    function () {
        const hashes = window.location.href;
        var argu = hashes.split('parmams=');
        argu = argu[1].split('&cred=');
        let queryParams = JSON.parse('{"' + argu[0].replaceAll(":", '":').replaceAll(",", ',"').replaceAll("|", '"') + '}');
        $('#inputhiddenReferenceModule').val(queryParams.ReferenceModule);
        $('#inputhiddenReferenceID').val(queryParams.ReferenceID);
        $('#inputhiddenSourceQID1').val(queryParams.SourceQID1);
        $('#inputhiddenSourceQID2').val(queryParams.SourceQID2);
        $('#inputhiddenSourceQID3').val(queryParams.SourceQID3);
        $('#inputhiddenSourceSID').val(queryParams.SourceSID);
        $('#inputhiddenSourceID').val(queryParams.SourceID);
        $('#inputhiddeniAccountQID').val(queryParams.iAccountQID);

        let cred = argu[1].split('&ReferenceDate=');

        jQuery('#inputhiddenCredential').val(cred[0].replaceAll("|", '"'));
        $('#inputhiddenReferenceDate').val(cred[1].replaceAll("%20", " "));

        listUploadedFiles(queryParams.SourceQID1, queryParams.SourceQID2, queryParams.SourceQID3, queryParams.SourceSID);
    }
);

function addNewFile(fileValue) {
    let fileID = Math.floor(Math.random() * 1000000);
    let newFile = `
        <div id="row${fileID}" class="input-group py-2">
            <div class="input-group-prepend">
                <div class="input-group-text">
                    <input id="checkboxSelectFile${fileID}" type="checkbox" value="${fileID}" onchange="selectFile(this.value)">
                </div>
            </div>
            <input type="text" class="form-control" id="archiveFile${fileID}" value="${fileValue.name}" disabled>
            <div class="input-group-append">
                <button class="btn btn-danger" type="button" name="${fileID}" onclick="removeFile(this.name)"><i class="ti-trash"></i></button>
                <button class="btn btn-warning" id="uploadBtn-${fileID}" type="button" name="${fileID}" onclick="UploadSingleAttachment(this.name)"><i class="ti-export"></i></button>
            </div>
        </div>
    `;
    $('#row2').append(newFile);
}

$('#archiveFiles').on('change', function () {

    $('#row2').html('');
    $('#addFilesLbl').addClass('d-none');
    ArchiveFiles = Object.values($("#archiveFiles").get(0).files);
    let lbl = '';
    for (let i = 0; i < ArchiveFiles.length; i++) {
        let file = ArchiveFiles[i];
        addNewFile(file);

        if (lbl !== '')
            lbl += ', ';

        lbl += file.name;
    }

    $('#archiveFilesLbl').html(`${lbl.substring(0, 60)}...`);

});

function removeFile(fileID) {

    let fileName = $('#archiveFile' + fileID).val();
    let fileIndex = ArchiveFiles.findIndex((item) => item.name === fileName);

    ArchiveFiles.splice(fileIndex, 1);

    if (SeletedFiles.length > 0) {
        let selectedFileIndex = SeletedFiles.findIndex((item) => item.name === fileName);
        SeletedFiles.splice(selectedFileIndex, 1);
    }
    $('#archiveFilesLbl').html('');
    jQuery('#row' + fileID).remove();
}

function selectFile(fileID) {
    let fileName = $('#archiveFile' + fileID).val();

    if ($(`#checkboxSelectFile${fileID}`).is(':checked')) {
        let fileValue = ArchiveFiles.find((item) => item.name === fileName);
        SeletedFiles.push(fileValue);
    }
    else {
        let selectedFileIndex = SeletedFiles.findIndex((item) => item.name === fileName);
        SeletedFiles.splice(selectedFileIndex, 1);
    }
    if (SeletedFiles.length !== 0) {
        $('#archiveFilesLbl').html('');
        $('#btnUploadSelected').removeAttr("disabled");
    }
    else {
        $('#btnUploadSelected').attr("disabled", "true")
    }
}

function uploadFiles() {
    if (SeletedFiles.length !== 0) {
        $('#addFilesLbl').addClass('d-none');
        UploadAttachment(SeletedFiles);
    }
    else {
        if (ArchiveFiles.length !== 0) {
            $('#addFilesLbl').addClass('d-none');
            UploadAttachment(ArchiveFiles);
        }
        else {
            $('#addFilesLbl').removeClass('d-none');
            return;
        }
    }
}

//Attachment
function UploadAttachment(files) {

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    let data = new FormData();
    data.append("H", cred.h);
    data.append("M", cred.m);
    data.append("U", cred.u);

    $("#uploadingLbl").removeClass(["d-none"]);

    let ReferenceModule = $('#inputhiddenReferenceModule').val();
    let ReferenceID = $('#inputhiddenReferenceID').val();
    let ReferenceDate = $('#inputhiddenReferenceDate').val();
    let SourceQID1 = $('#inputhiddenSourceQID1').val();
    let SourceQID2 = $('#inputhiddenSourceQID2').val();
    let SourceQID3 = $('#inputhiddenSourceQID3').val();
    let SourceSID = $('#inputhiddenSourceSID').val();
    let SourceID = $('#inputhiddenSourceID').val();

    data.append("ReferenceModule", ReferenceModule);
    data.append("ReferenceID", ReferenceID);
    data.append("ReferenceDate", ReferenceDate);
    data.append("SourceQID1", SourceQID1);
    data.append("SourceQID2", SourceQID2);
    data.append("SourceQID3", SourceQID3);
    data.append("SourceSID", SourceSID);
    data.append("SourceID", SourceID);

    let iAccountQID = $('#inputhiddeniAccountQID').val();
    if (iAccountQID === "")
        return;

    data.append("iAccountQID", iAccountQID);

    let n = files.length;

    for (var i = 0; i < n; i++) {
        data.append("UploadAttachment", files[i]);
    }

    let srv = "/iServices/Core/Arc/File_Upload.asmx/UploadAttachment";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Attachments has been uploaded successfully.");
                $("#uploadingLbl").addClass(["d-none"]);
                listUploadedNewFiles(SourceQID1, SourceQID2, SourceQID3, SourceSID);
            },
            failure: function (response) {
                alert("Failed: " + response.d);
            }
        });
}

function UploadSingleAttachment(fileID) {

    var cred;

    cred = jQuery('#inputhiddenCredential').val();

    cred = JSON.parse(cred);

    let data = new FormData();
    data.append("H", cred.h);
    data.append("M", cred.m);
    data.append("U", cred.u);

    $("#uploadingLbl").removeClass(["d-none"]);

    let ReferenceModule = $('#inputhiddenReferenceModule').val();
    let ReferenceID = $('#inputhiddenReferenceID').val();
    let ReferenceDate = $('#inputhiddenReferenceDate').val();
    let SourceQID1 = $('#inputhiddenSourceQID1').val();
    let SourceQID2 = $('#inputhiddenSourceQID2').val();
    let SourceQID3 = $('#inputhiddenSourceQID3').val();
    let SourceSID = $('#inputhiddenSourceSID').val();
    let SourceID = $('#inputhiddenSourceID').val();

    data.append("ReferenceModule", ReferenceModule);
    data.append("ReferenceID", ReferenceID);
    data.append("ReferenceDate", ReferenceDate);
    data.append("SourceQID1", SourceQID1);
    data.append("SourceQID2", SourceQID2);
    data.append("SourceQID3", SourceQID3);
    data.append("SourceSID", SourceSID);
    data.append("SourceID", SourceID);

    let iAccountQID = $('#inputhiddeniAccountQID').val();
    if (iAccountQID === "")
        return;

    data.append("iAccountQID", iAccountQID);

    let fileName = $('#archiveFile' + fileID).val();
    let fileIndex = ArchiveFiles.findIndex((item) => item.name === fileName);
    let file = ArchiveFiles.find((item) => item.name === fileName);

    data.append("UploadAttachment", file);


    let srv = "/iServices/Core/Arc/File_Upload.asmx/UploadAttachment";

    $.ajax(
        {
            type: "POST",
            url: srv,
            data: data,
            //contentType: "application/json; charset=utf-8",
            //dataType: "json",
            processData: false,
            contentType: false,
            //async: "true",
            //cache: "false",
            success: function (response) {
                alert("Attachments has been uploaded successfully.");
                ArchiveFiles.splice(fileIndex, 1);
                SeletedFiles.splice(fileIndex, 1);
                jQuery(`#uploadBtn-${fileID}`).attr("disabled", "true");
                $("#uploadingLbl").addClass(["d-none"]);
                listUploadedNewFiles(SourceQID1, SourceQID2, SourceQID3, SourceSID);
            },
            failure: function (response) {
                alert("Failed: " + response.d);
            }
        });

}

function listUploadedFiles(SourceQID1, SourceQID2, SourceQID3, SourceSID) {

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

    $("#FilesLoad").removeClass(["d-none"]);

    argument.push('');//iQID
    argument.push('');//FolderQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//TypeQID
    argument.push('');//Top
    let where = `SourceQID1 = '${SourceQID1}' AND [IsDeleted] = 0`;
    if (!faltyValue(SourceQID2)) {
        where += ` AND SourceQID2 = '${SourceQID2}'`;
    }
    if (!faltyValue(SourceQID3)) {
        where += ` AND SourceQID3 = '${SourceQID3}'`;
    }
    if (!faltyValue(SourceSID)) {
        where += ` AND SourceSID = '${SourceSID}'`;
    }
    argument.push(where);//Where
    argument.push('');//Keyword
    argument.push('Order By UploadDateTime Desc');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Arc/Files.asmx/iArc_Files_Sp_Qry";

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
                ShowFiles(response.d);
                $("#FilesLoad").addClass(["d-none"]);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#filesTable", "before");
            }
        });

}

function ShowFiles(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    jQuery('#tbodyFiles').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#filesTable", "before");
        return;
    }
    var rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let UploadDateTime = row["UploadDateTime"];
        let CreationTime = row["CreationTime"];
        let Directory = row["Directory"];
        let Exists = row["Exists"];
        let Extension = row["Extension"];
        let FullName = row["FullName"];
        let IsReadOnly = row["IsReadOnly"];
        let LastAccessTime = row["LastAccessTime"];
        let LastWriteTime = row["LastWriteTime"];
        let Length = row["Length"];
        let PhysicalPath = row["PhysicalPath"];
        let VirtualPath = row["VirtualPath"];
        let Height = row["Height"];
        let Width = row["Width"];
        let ReferenceModule = row["ReferenceModule"];
        let ReferenceID = row["ReferenceID"];
        let ReferenceDate = row["ReferenceDate"];
        let SourceQID1 = row["SourceQID1"];
        let SourceQID2 = row["SourceQID2"];
        let SourceQID3 = row["SourceQID3"];
        let SourceSID = row["SourceSID"];
        let SourceID = row["SourceID"];
        let IsDeleted = row["IsDeleted"];
        let FolderQID = row["FolderQID"];
        let ClassQID = row["ClassQID"];
        let CategoryQID = row["CategoryQID"];
        let TypeQID = row["TypeQID"];
        let Description = row["Description"];
        let SystemDescription = row["SystemDescription"];
        let iAccountQID = row["iAccountQID"];

        rowdetails += '<tr class="align-content-center" id="' + iQID + '-tr">';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-UploadDateTimeField">' + UploadDateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ReferenceModuleField"><a href="' + VirtualPath + '" target="_blank">' + ReferenceID.replaceAll('%20', '') + ' - ' + SystemDescription + '</a></td>';

        rowdetails += '<td class="text-center">';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="viewFile(' + `'${iQID}'` + ');" data-target="#delFileModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '</td>';

        //rownumber++;
        rowdetails += '</tr>';
    }

    $('#tbodyFiles').append(rowdetails);

}

function listUploadedNewFiles(SourceQID1, SourceQID2, SourceQID3, SourceSID) {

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

    $("#FilesLoad").removeClass(["d-none"]);

    argument.push('');//iQID
    argument.push('');//FolderQID
    argument.push('');//ClassQID
    argument.push('');//CategoryQID
    argument.push('');//TypeQID
    argument.push('');//Top
    let where = `SourceQID1 = '${SourceQID1}'`;
    if (!faltyValue(SourceQID2)) {
        where += ` AND SourceQID2 = '${SourceQID2}'`;
    }
    if (!faltyValue(SourceQID3)) {
        where += ` AND SourceQID3 = '${SourceQID3}'`;
    }
    if (!faltyValue(SourceSID)) {
        where += ` AND SourceSID = '${SourceSID}'`;
    }
    where += 'AND DATEDIFF(ss,UploadDateTime,GETDATE()) < 5 AND [IsDeleted] = 0';
    argument.push(where);//Where
    argument.push('[IsDeleted]');//Keyword
    argument.push('Order By UploadDateTime Desc');//Order

    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);
    var srv = "/iServices/Core/Arc/Files.asmx/iArc_Files_Sp_Qry";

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
                $("#FilesLoad").addClass(["d-none"]);
                ShowNewFiles(response.d);
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#filesTable", "before");
            }
        });

}

function ShowNewFiles(result) {
    var rows = JSON.parse(result);

    var msg = rows.iMessage;
    var cls = rows.iClass;
    //jQuery('#tbodyFiles').html('');

    if (cls !== "Success") {
        AlertDissmissalText(msg, cls, "#filesTable", "before");
        return;
    }
    var rowdetails = '';

    for (c = 0; c < rows.iData.length; ++c) {
        var row = rows.iData[c];
        let iQID = row["iQID"];
        let iUID = row["iUID"];
        let UploadDateTime = row["UploadDateTime"];
        let CreationTime = row["CreationTime"];
        let Directory = row["Directory"];
        let Exists = row["Exists"];
        let Extension = row["Extension"];
        let FullName = row["FullName"];
        let IsReadOnly = row["IsReadOnly"];
        let LastAccessTime = row["LastAccessTime"];
        let LastWriteTime = row["LastWriteTime"];
        let Length = row["Length"];
        let PhysicalPath = row["PhysicalPath"];
        let VirtualPath = row["VirtualPath"];
        let Height = row["Height"];
        let Width = row["Width"];
        let ReferenceModule = row["ReferenceModule"];
        let ReferenceID = row["ReferenceID"];
        let ReferenceDate = row["ReferenceDate"];
        let SourceQID1 = row["SourceQID1"];
        let SourceQID2 = row["SourceQID2"];
        let SourceQID3 = row["SourceQID3"];
        let SourceSID = row["SourceSID"];
        let SourceID = row["SourceID"];
        let IsDeleted = row["IsDeleted"];
        let FolderQID = row["FolderQID"];
        let ClassQID = row["ClassQID"];
        let CategoryQID = row["CategoryQID"];
        let TypeQID = row["TypeQID"];
        let Description = row["Description"];
        let SystemDescription = row["SystemDescription"];
        let iAccountQID = row["iAccountQID"];

        rowdetails += '<tr class="align-content-center table-success" id="' + iQID + '-tr">';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-UploadDateTimeField">' + UploadDateTime + '</td>';
        rowdetails += '<td class="align-middle" id ="' + iQID + '-ReferenceModuleField"><a href="' + VirtualPath + '" target="_blank">' + ReferenceID.replaceAll('%20', '') + ' - ' + SystemDescription + '</a></td>';

        rowdetails += '<td class="text-center">';
        rowdetails += '<button class="btn btn-danger btn-sm waves-effect waves-light btn-circle m-2" data-toggle="modal" name="' + iQID + '" onclick="viewFile(' + `'${iQID}'` + ');" data-target="#delFileModal" data-whatever="@mdo" type="button"><i class="ti-trash"></i></button>';
        rowdetails += '</td>';

        //rownumber++;
        rowdetails += '</tr>';
    }

    $('#tbodyFiles').prepend(rowdetails);

}

function viewFile(iQID) {
    $('#inputhiddenFileID').val(iQID);
}

function File_Delete() {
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

    let iQID = $('#inputhiddenFileID').val();

    argument.push(iQID);//iQID  


    var data = { Credential: arr, Data: argument };
    var datastr = JSON.stringify(data);

    var srv = "/iServices/Core/Arc/Files.asmx/iArc_Files_Sp_Del";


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
                jQuery('#' + iQID + '-tr').remove();
                $('#inputhiddenFileID').val('');
                var message = JSON.parse(response.d);
                AlertDissmissalText(message.iMessage, message.iClass, "#filesTable", "before");
            },
            error: function (response, status, err) {
                AlertDissmissalText(err, "Danger", "#filesTable", "before");
            }
        });

}