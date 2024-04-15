function check()
{
    // #region Start and End Check

    if ($('#inputStart').val() != '') {
        $('#inputCreatedByNotes').prop('disabled', 'disabled');
        $('#inputDescription').prop('disabled', 'disabled');
        $('#inputPlannedTime').prop('disabled', 'disabled');
        $('#inputStart').prop('disabled', 'disabled');
        $('#selectInChargeQID').prop('disabled', 'disabled');
        $('#selectTypeQID').prop('disabled', 'disabled');
        $('#inputStartDateTime').prop('disabled', 'disabled');
        $('#selectTaskQID').prop('disabled', 'disabled');
        $('#inputInChargeNotes').prop('disabled', 'disabled');
        $('#selectTeamQID').prop('disabled', 'disabled');
        $('#selectProjectQID').prop('disabled', 'disabled');
        $('#selectStageQID').prop('disabled', 'disabled');
    }

    if ($('#inputEnd').val() === '') {
        $('#inputEnd').prop('disabled', false);
    }
    else
    {
        $('#inputEnd').prop('disabled', 'disabled');

    }

    // #endregion


    // #region Finish and Cancel Check
    if ($('#inputFinished').val() === 'True') {
        $('#inputFinished').prop('disabled', 'disabled');
        $('#inputCanceled').prop('disabled', 'disabled');
        $('#inputManagerNotes').prop('disabled', 'disabled');
    }
    // #endregion


}

function Time() {
    var formattedDate = new Date().toISOString();

    jQuery('#inputStartDateTime').val(formattedDate);
}




