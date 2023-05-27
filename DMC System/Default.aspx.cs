using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.UI;
using System.Web.UI.WebControls;
using System.Xml;
using System.Web.Security;

namespace DMC_System
{
    public partial class Default : iCore.Web.Base.iPage
    {
        protected void Page_Init(object sender, EventArgs e)
        {
            if (Session["iAcc"] == null && this.ModuleName != "Admin")
                Response.Redirect("~/iForms/Security/Default.aspx?Module=Security");


            if (!IsPostBack)
            {
                System.Boolean? IsActive; System.Boolean? IsAllow;

                Check(out IsActive, out IsAllow);

                //if (!IsActive.Value || !IsAllow.Value)
                //    Response.Redirect("~/Center");

            }
        }

        protected void Page_Load(object sender, EventArgs e)
        {

            if (!IsPostBack)
            {
                System.Boolean? IsActive; System.Boolean? IsAllow;

                Check(out IsActive, out IsAllow);

                if (!IsActive.Value || !IsAllow.Value)
                    Response.Redirect("~/Center");

            }
        }

        void Check(out System.Boolean? IsActive, out System.Boolean? IsAllow)
        {
            string hallmark = DMC_System.Properties.Settings.Default.Hallmark;
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();


            IsActive = true;
            IsAllow = true;

            #region Paramters
            string User = HttpContext.Current.User.Identity.Name;

            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? ModuleQID = null;
            System.Guid? FormQID = null;
            System.Guid? PermissionQID = null;
            System.Guid? LanguageQID = null;
            System.Guid? CultureQID = null;
            System.String iUID = null;
            System.String sUID = null;
            System.String Name = null;
            System.String Descriptions = null;
            System.String Permission = null;
            System.String UserName = User;
            System.String Notes = null;
            System.Guid? iAccountQID = null;
            System.String iEntry = UserName;
            System.DateTime? iEntryTime = DateTime.Now;
            System.String iEntrySystem = "DMS-iManager-Modules-And-Permissions";
            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] != null)
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Sys.iSys_Modules modules = new iCore.Sys.iSys_Modules(hallmark);
            iCore.Sys.iSys_Module_Forms module_Forms = new iCore.Sys.iSys_Module_Forms(hallmark);
            iCore.Sys.iSys_Permissions permissions = new iCore.Sys.iSys_Permissions(hallmark);

            //try
            //{
            sUID = Name = Descriptions = this.ModuleName;
            Notes = "Module First Entry For : " + DateTime.Now + " - " + iEntrySystem + " - By: " + UserName;
            modules.iSys_Modules_Sp_Ins(iSession,
                                        iLang,
                                        ref iProcess,
                                        ref ModuleQID,
                                        iUID,
                                        sUID,
                                        Name,
                                        Descriptions,
                                        UserName,
                                        ref IsActive,
                                        ref IsAllow,
                                        Notes,
                                        iAccountQID,
                                        iEntry,
                                        iEntryTime,
                                        iEntrySystem,
                                        iEntryDevice,
                                        iUser,
                                        ref iMessage,
                                        ref iMessageText);
            //}
            //catch (Exception e)
            //{

            //}

            if (!IsActive.Value)
                return;



            sUID = Name = Descriptions = this.FormName;
            Notes = "Module Form First Entry For : " + DateTime.Now + " - " + iEntrySystem + " - By: " + UserName;

            if (ModuleQID != null)
            {
                //try { 
                module_Forms.iSys_Module_Forms_Sp_Ins(iSession,
                                                        iLang,
                                                        ref iProcess,
                                                        ref FormQID,
                                                        iUID,
                                                        sUID,
                                                        Name,
                                                        Descriptions,
                                                        UserName,
                                                        ModuleQID,
                                                        ref IsActive,
                                                        ref IsAllow,
                                                        Notes,
                                                        iAccountQID,
                                                        iEntry,
                                                        iEntryTime,
                                                        iEntrySystem,
                                                        iEntryDevice,
                                                        iUser,
                                                        ref iMessage,
                                                        ref iMessageText);
                //catch (Exception e)
                //{

                //}

                if (!IsActive.Value)
                    return;

                if (FormQID != null)
                {

                    Notes = "Permission First Entry For : " + DateTime.Now + " - " + iEntrySystem + " - By: " + UserName;
                    //try { 
                    permissions.iSys_Permissions_Sp_Ins(iSession,
                                                        iLang,
                                                        ref iProcess,
                                                        ref PermissionQID,
                                                        UserName,
                                                        ModuleQID,
                                                        null,
                                                        LanguageQID,
                                                        CultureQID,
                                                        ref IsAllow,
                                                        ref Permission,
                                                        Notes,
                                                        iAccountQID,
                                                        iEntry,
                                                        iEntryTime,
                                                        iEntrySystem,
                                                        iEntryDevice,
                                                        iUser,
                                                        ref iMessage,
                                                        ref iMessageText);
                    //catch (Exception e)
                    //{

                    //}


                    //try {
                    PermissionQID = null;
                    permissions.iSys_Permissions_Sp_Ins(iSession,
                                                        iLang,
                                                        ref iProcess,
                                                        ref PermissionQID,
                                                        UserName,
                                                        ModuleQID,
                                                        FormQID,
                                                        LanguageQID,
                                                        CultureQID,
                                                        ref IsAllow,
                                                        ref Permission,
                                                        Notes,
                                                        iAccountQID,
                                                        iEntry,
                                                        iEntryTime,
                                                        iEntrySystem,
                                                        iEntryDevice,
                                                        iUser,
                                                        ref iMessage,
                                                        ref iMessageText);
                    //catch (Exception e)
                    //{

                    //}
                }
            }







        }

    }
}