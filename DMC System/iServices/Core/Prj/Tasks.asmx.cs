using DocumentFormat.OpenXml.Wordprocessing;
using iCore.Prj;
using System;
using System.Collections.Generic;
using System.Data;
using System.Diagnostics.Contracts;
using System.Linq;
using System.Runtime.InteropServices;
using System.Runtime.InteropServices.ComTypes;
using System.Security.Cryptography.Xml;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Security;
using System.Web.Services;

namespace DMC_System.iServices.Core.Prj

{
    /// <summary>
    /// Summary description for 
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Tasks : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Tasks()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetOrigin(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region
            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? TypeQID = null;
            if (Data[1].Length != 0)
                TypeQID = new Guid(Data[1]);

            System.Guid? CreatedByQID = null;
            if (Data[2].Length != 0)
                CreatedByQID = new Guid(Data[2]);

            System.Guid? InChargeQID = null;
            if (Data[3].Length != 0)
                InChargeQID = new Guid(Data[3]);

            System.Guid? TeamQID = null;
            if (Data[4].Length != 0)
                TeamQID = new Guid(Data[4]);

            System.Guid? ManagerQID = null;
            if (Data[5].Length != 0)
                ManagerQID = new Guid(Data[5]);

            System.Guid? ProjectQID = null;
            if (Data[6].Length != 0)
                ProjectQID = new Guid(Data[6]);

            System.Guid? StageQID = null;
            if (Data[7].Length != 0)
                StageQID = new Guid(Data[7]);

            System.Guid? TaskQID = null;
            if (Data[8].Length != 0)
                TaskQID = new Guid(Data[8]);

            System.Guid? iAccountQID = null;
            if (Data[9].Length != 0)
                iAccountQID = new Guid(Data[9]);
            
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Prj.iPrj_Tasks Tasks  = new iCore.Prj.iPrj_Tasks (Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Tasks.GetOrigin(
                    iQID,
                    TypeQID,
                    CreatedByQID,
                    InChargeQID,
                    TeamQID,
                    ManagerQID,
                    ProjectQID,
                    StageQID,
                    TaskQID,
                    iAccountQID);
                    iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string GetView(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? TypeQID = null;
            if (Data[1].Length != 0)
                TypeQID = new Guid(Data[1]);

            System.Guid? CreatedByQID = null;
            if (Data[2].Length != 0)
                CreatedByQID = new Guid(Data[2]);

            System.Guid? InChargeQID = null;
            if (Data[3].Length != 0)
                InChargeQID = new Guid(Data[3]);

            System.Guid? TeamQID = null;
            if (Data[4].Length != 0)
                TeamQID = new Guid(Data[4]);

            System.Guid? ManagerQID = null;
            if (Data[5].Length != 0)
                ManagerQID = new Guid(Data[5]);

            System.Guid? ProjectQID = null;
            if (Data[6].Length != 0)
                ProjectQID = new Guid(Data[6]);

            System.Guid? StageQID = null;
            if (Data[7].Length != 0)
                StageQID = new Guid(Data[7]);

            System.Guid? TaskQID = null;
            if (Data[8].Length != 0)
                TaskQID = new Guid(Data[8]);

            System.Guid? iAccountQID = null;
            if (Data[9].Length != 0)
                iAccountQID = new Guid(Data[9]);
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Tasks.GetView(
                    iQID,
                    TypeQID,
                    CreatedByQID,
                    InChargeQID,
                    TeamQID,
                    ManagerQID,
                    ProjectQID,
                    StageQID,
                    TaskQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + dataTable.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in dataTable.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in dataTable.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_Qry(string[] Credential, string[] Data)
        {
            string result = "";

            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;
            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }

            try
            {
                ClientMachineName = low.Decrypt(ClientMachineName, Hallmark);
                ClientHallmark = low.Decrypt(ClientHallmark, Hallmark);
                UserName = Credential[2].Trim();
                UserName = low.Decrypt(UserName, Hallmark);

                if (UserName != HttpContext.Current.User.Identity.Name)
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion


            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = 0;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? TypeQID = null;
            if (Data[1].Length != 0)
                TypeQID = new Guid(Data[1]);

            System.Guid? CreatedByQID = null;
            if (Data[2].Length != 0)
                CreatedByQID = new Guid(Data[2]);

            System.Guid? InChargeQID = null;
            if (Data[3].Length != 0)
                InChargeQID = new Guid(Data[3]);

            System.Guid? TeamQID = null;
            if (Data[4].Length != 0)
                TeamQID = new Guid(Data[4]);

            System.Guid? ManagerQID = null;
            if (Data[5].Length != 0)
                ManagerQID = new Guid(Data[5]);

            System.Guid? ProjectQID = null;
            if (Data[6].Length != 0)
                ProjectQID = new Guid(Data[6]);

            System.Guid? StageQID = null;
            if (Data[7].Length != 0)
                StageQID = new Guid(Data[7]);

            System.Guid? TaskQID = null;
            if (Data[8].Length != 0)
                TaskQID = new Guid(Data[8]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[9].Length != 0)
                Top = Data[9];

            System.String Where = null;
            if (Data[10].Length != 0)
                Where = Data[10];

            System.String Keyword = null;
            if (Data[11].Length != 0)
                Keyword = Data[11];

            System.String Order = null;
            if (Data[12].Length != 0)
                Order = Data[12];

            System.Int32? NoOfRecords = null;


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }

            //System.String Where = "CreatedByQID = '" + CreatedByQID.ToString ()
            //                        + "' OR ManagerQID = '" + ManagerQID.ToString ()
            //                        + "' OR InChargeQID = '" + InChargeQID.ToString () 
            //                        + "' OR [TeamQID] = (SELECT TOP 1 [iQID] FROM [iPrj].[Teams] WHERE [ManagerQID] = '"
            //                            + ManagerQID.ToString () + "' AND [iAccountQID] = '" 
            //                            + iAccountQID.ToString () + "')";

            #endregion


            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks(Hallmark);


            #region Tasks
            try
            {
                #region iPrj_Tasks_Sp_Qry  
                Tasks.iPrj_Tasks_Sp_Qry(
                                                     ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    TypeQID,
                                                    CreatedByQID,
                                                    InChargeQID,
                                                    TeamQID,
                                                    ManagerQID,
                                                    ProjectQID,
                                                    StageQID,
                                                    TaskQID,
                                                    iAccountQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    Top,
                                                    Where,
                                                    Keyword,
                                                    Order
                                                    );
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Tasks.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Tasks.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            #endregion


            #region TotalRecordsNo

            int? TotalRecordsNo = 0;

            try
            {
                #region iPrj_Project_Stages_Fn_Count  
                TotalRecordsNo = Tasks.iPrj_Tasks_Fn_Count(null);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            #region RecordsNo
            int RecordsNo = iAffectedRowsNo;
            #endregion

            #region ResultOfRecords
            int? ResultOfRecords = 0;
            try
            {
                #region iWrm_Transaction_Project_Stages_Sp_Qry_Count  
                Tasks.iPrj_Tasks_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     iQID,
                                     TypeQID,
                                     CreatedByQID,
                                     InChargeQID,
                                     TeamQID,
                                     ManagerQID,
                                     ProjectQID,
                                     StageQID,
                                     TaskQID,
                                     iAccountQID,
                                     iUser,
                                     ref iMessage,
                                     ref iMessageText,
                                     Where,
                                     Keyword,
                                     ref ResultOfRecords);
                #endregion
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            #endregion

            List<System.Xml.XmlNode> langs = languages.GetLanguages();

            #region langs

            List<Dictionary<string, string>> langsrows = new List<Dictionary<string, string>>();

            Dictionary<string, string> langrow;

            foreach (System.Xml.XmlNode l in langs)
            {
                langrow = new Dictionary<string, string>();
                langrow.Add("NodeName", l.Name);
                langrow.Add("Name", l.Attributes["Name"].Value);
                langrow.Add("NaturalName", l.Attributes["NaturalName"].Value);
                langrow.Add("Class", l.Attributes["Class"].Value);
                langrow.Add("Icon", l.Attributes["Icon"].Value);
                langrow.Add("NativeName", l.Attributes["NativeName"].Value);
                langsrows.Add(langrow);
            }
            #endregion

            #region TableLocalizations
            List<Dictionary<string, string>> Localizerows = new List<Dictionary<string, string>>();
            Dictionary<string, string> Localizerow;
            if (iQID != null)
            {

                iCore.Sys.iSys_TableLocalizations TableLocalizations = new iCore.Sys.iSys_TableLocalizations(Hallmark);

                TableLocalizations.iSys_TableLocalizations_Sp_Query(iSession,
                    null,
                    ref iProcess,
                    null,
                    "[iPrj].[Project_Stages]",
                    iQID,
                    null,
                    null,
                    null,
                    null,
                    null,
                    iAccountQID,
                    null,
                    ref iMessage,
                    ref iMessageText,
                    null,
                    null,
                    null,
                    null,
                    null);

                foreach (System.Data.DataRow dr in TableLocalizations.Rows)
                {
                    Localizerow = new Dictionary<string, string>();

                    foreach (System.Data.DataColumn dc in TableLocalizations.Columns)
                    {
                        if (AcceptLocalizations(dc.ColumnName))
                            Localizerow.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                    }

                    Localizerows.Add(Localizerow);
                }
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);

            if (iQID == null)
            {
                result += ",\"iDataLang\":";
                result += Js.Serialize(langsrows);
                result += ",\"TotalRecordsNo\":";
                result += TotalRecordsNo.ToString();
                result += ",\"RecordsNo\":";
                result += RecordsNo.ToString();
                result += ",\"ResultOfRecords\":";
                result += ResultOfRecords.ToString();
            }
            else
            {
                result += ",\"iDataLocalize\":";
                result += Js.Serialize(Localizerows);
            }

            result += "\n}";

            return result;
        }

       
        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_Ins(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            
#region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);

            System.Guid? CreatedByQID = null;
            if (Data[3].Length != 0)
                CreatedByQID = new Guid(Data[3]);

            System.String CreatedByNotes = null;
            if (Data[4].Length != 0)
                CreatedByNotes = Data[4];

            System.String Description = null;
            if (Data[5].Length != 0)
                Description = Data[5];

            System.DateTime? StartDateTime = DateTime.Now;
            if (Data[6].Length != 0)
                StartDateTime = Convert.ToDateTime (Data[6]);


            System.Int32? PlannedTime = null;
            if (Data[7].Length != 0)
                PlannedTime = Convert.ToInt32( Data[7]);

            System.String DatePart = null;
            if (Data[8].Length != 0)
                DatePart = Data[8];

            System.DateTime? Start = null;
            if (Data[9].Length != 0)
                Start = Convert.ToDateTime (Data[9]);

            System.DateTime? End = null;
            if (Data[10].Length != 0)
                End = Convert.ToDateTime(Data[10]);

            System.Guid? InChargeQID = null;
            if (Data[11].Length != 0)
                InChargeQID = new Guid(Data[11]);

            System.String InChargeNotes = null;
            if(Data[12].Length != 0)
                InChargeNotes = Data[12];

            System.Guid? TeamQID = null;
            if (Data[13].Length != 0)
                TeamQID = new Guid(Data[13]);

            System.Guid? ManagerQID = null;
            if (Data[14].Length != 0)
                ManagerQID = new Guid(Data[14]);

            System.String ManagerNotes = null;
            if (Data[15].Length != 0)
                ManagerNotes = Data[15];

            System.Guid? ProjectQID = null;
            if (Data[16].Length != 0)
                ProjectQID = new Guid(Data[16]);

            System.Guid? StageQID = null;
            if (Data[17].Length != 0)
                StageQID = new Guid(Data[17]);

            System.Boolean? Canceled = false;
            if (Data[18].Length != 0)
                Canceled = Convert.ToBoolean( Data[18]);

            System.Boolean? Finished = false;
            if (Data[19].Length != 0)
                Finished = Convert.ToBoolean(Data[19]);

            System.Decimal? Cost = (decimal?) 0.00;
            if (Data[20].Length != 0)
                Cost = Convert.ToDecimal(Data[20]);

            System.Guid? TaskQID = null;
            if (Data[21].Length != 0)
                TaskQID = new Guid (Data[21]);



            System.String Reference = null;
            if (Data[22].Length != 0)
                Reference = Data[22];


            System.DateTime? ReferenceDate = null;
            if (Data[23].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[23]);

            System.String priority = null;
            if (Data[24].Length != 0)
                priority = Data[24];


            System.Boolean? IsRecurring = false;
            if (Data[25].Length != 0)
                IsRecurring = Convert.ToBoolean(Data[25]);

            System.Guid? SourceEmployeeQID = null;
            if (Data[26].Length != 0)
                SourceEmployeeQID = new Guid(Data[26]);

            System.Guid? EmployeeQID = null;
            if (Data[27].Length != 0)
                EmployeeQID = new Guid(Data[27]);


            System.Guid? SourceLocationQID = null;
            if (Data[28].Length != 0)
                SourceLocationQID = new Guid(Data[28]);

            System.Guid? LocationQID = null;
            if (Data[29].Length != 0)
                LocationQID = new Guid(Data[29]);

            System.Guid? SourceContactQID = null;
            if (Data[30].Length != 0)
                SourceContactQID = new Guid(Data[30]);


            System.Guid? ContactQID = null;
            if (Data[31].Length != 0)
                ContactQID = new Guid(Data[31]);

                                                 
                                              

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrt-week-plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion
            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks(Hallmark);

           try
            {
                #region iPrj_Tasks_Sp_Ins  
                Tasks.iPrj_Tasks_Sp_Ins(
                                                   ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    ref iQID,
                                                    iUID,
                                                    TypeQID,
                                                    CreatedByQID,
                                                    CreatedByNotes,
                                                    Description,
                                                    StartDateTime,
                                                    PlannedTime,
                                                    DatePart,
                                                    Start,
                                                    End,
                                                    InChargeQID,
                                                    InChargeNotes,
                                                    TeamQID,
                                                    ManagerQID,
                                                    ManagerNotes,
                                                    ProjectQID,
                                                    StageQID,
                                                    Canceled,
                                                    Finished,
                                                    Cost,
                                                    TaskQID,
                                                    Reference,
                                                    ReferenceDate,
                                                    priority,
                                                    IsRecurring,
                                                    SourceEmployeeQID,
                                                    EmployeeQID,
                                                    SourceLocationQID,
                                                    LocationQID,
                                                    SourceContactQID,
                                                    ContactQID,
                                                    iAccountQID,
                                                    iEntry,
                                                    iEntryTime,
                                                    iEntrySystem,
                                                    iEntryDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message.Replace("\r", "").Replace("\n", "") + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iPrj_Att_Tasks_Qry(iQID);
            result += "\n}";
            return result;

            
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_Upd(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID = Data[1];

            System.Guid? TypeQID = null;
            if (Data[2].Length != 0)
                TypeQID = new Guid(Data[2]);

            System.Guid? CreatedByQID = null;
            if (Data[3].Length != 0)
                CreatedByQID = new Guid(Data[3]);

            System.String CreatedByNotes = null;
            if (Data[4].Length != 0)
                CreatedByNotes = Data[4];

            System.String Description = null;
            if (Data[5].Length != 0)
                Description = Data[5];

            System.DateTime? StartDateTime = null;
            if (Data[6].Length != 0)
                StartDateTime = Convert.ToDateTime(Data[6]);

            System.Int32? PlannedTime = null; 
            if (Data[7].Length != 0)
                PlannedTime = Convert.ToInt32(Data[7]);

            System.String DatePart = null;
            if (Data[8].Length != 0)
                DatePart = Data[8];

            System.DateTime? Start = null;
            if (Data[9] != null && Data[9].Length != 0)
                Start = Convert.ToDateTime (Data[9]);

            System.DateTime? End = null;
            if (Data[10].Length != 0)
                End = Convert.ToDateTime(Data[10]);

            System.Guid? InChargeQID = null;
            if (Data[11].Length != 0)
                InChargeQID = new Guid(Data[11]);

            System.String InChargeNotes = null;
            if (Data[12].Length != 0)
                InChargeNotes = Data[12];

            System.Guid? TeamQID = null;
            if (Data[13].Length != 0)
                TeamQID = new Guid(Data[13]);

            System.Guid? ManagerQID = null;
            if (Data[14].Length != 0)
                ManagerQID = new Guid(Data[14]);

            System.String ManagerNotes = null;
            if (Data[15].Length != 0)
                ManagerNotes = Data[15];

            System.Guid? ProjectQID = null;
            if (Data[16].Length != 0)
                ProjectQID = new Guid(Data[16]);

            System.Guid? StageQID = null;
            if (Data[17].Length != 0)
                StageQID = new Guid(Data[17]);

            System.Boolean? Canceled = null;
            if (Data[18].Length != 0)
                Canceled = Convert.ToBoolean(Data[18]);

            System.Boolean? Finished = null;
            if (Data[19].Length != 0)
                Finished = Convert.ToBoolean(Data[19]);

            System.Decimal? Cost = null;
            if (Data[20].Length != 0)
                Cost = Convert.ToDecimal(Data[20]);

            System.Guid? TaskQID = null;
            if (Data[21].Length != 0)
                TaskQID = new Guid(Data[21]);



            System.String Reference = null;
            if (Data[22].Length != 0)
                Reference = Data[22];


            System.DateTime? ReferenceDate = null;
            if (Data[23].Length != 0)
                ReferenceDate = Convert.ToDateTime(Data[23]);

            System.String priority = null;
            if (Data[24].Length != 0)
                priority = Data[24];


            System.Boolean? IsRecurring = false;
            if (Data[25].Length != 0)
                IsRecurring = Convert.ToBoolean(Data[25]);

            System.Guid? SourceEmployeeQID = null;
            if (Data[26].Length != 0)
                SourceEmployeeQID = new Guid(Data[26]);

            System.Guid? EmployeeQID = null;
            if (Data[27].Length != 0)
                EmployeeQID = new Guid(Data[27]);


            System.Guid? SourceLocationQID = null;
            if (Data[28].Length != 0)
                SourceLocationQID = new Guid(Data[28]);

            System.Guid? LocationQID = null;
            if (Data[29].Length != 0)
                LocationQID = new Guid(Data[29]);

            System.Guid? SourceContactQID = null;
            if (Data[30].Length != 0)
                SourceContactQID = new Guid(Data[30]);


            System.Guid? ContactQID = null;
            if (Data[31].Length != 0)
                ContactQID = new Guid(Data[31]);




            System.Guid? iAccountQID = null;

            System.String iModify = null;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem =null;

            System.String iModifyDevice = null;

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks(Hallmark);

            try
            {
                #region iPrj_Project_Stages_Sp_Upd  
                Tasks.iPrj_Tasks_Sp_Upd(

                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iQID,
                                                    iUID,
                                                    TypeQID,
                                                    CreatedByQID,
                                                    CreatedByNotes,
                                                    Description,
                                                    StartDateTime,
                                                    PlannedTime,
                                                    DatePart,
                                                    Start,
                                                    End,
                                                    InChargeQID,
                                                    InChargeNotes,
                                                    TeamQID,
                                                    ManagerQID,
                                                    ManagerNotes,
                                                    ProjectQID,
                                                    StageQID,
                                                    Canceled,
                                                    Finished,
                                                    Cost,
                                                    TaskQID,
                                                    Reference,
                                                    ReferenceDate,
                                                    priority,
                                                    IsRecurring,
                                                    SourceEmployeeQID,
                                                    EmployeeQID,
                                                    SourceLocationQID,
                                                    LocationQID,
                                                    SourceContactQID,
                                                    ContactQID,
                                                    iAccountQID,
                                                    iModify,
                                                    iModifyTime,
                                                    iModifySystem,
                                                    iModifyDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iPrj_Att_Tasks_Qry(iQID);
            result += "\n}";
            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_Del(string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim();
            iCode.ValidateClient validateClient = new iCode.ValidateClient(ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Boolean? iDeleteRelatedData = null;
            System.Int32? iReference = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks(Hallmark);

            try
            {
                #region iPrj_Tasks_Sp_Del  
                Tasks.iPrj_Tasks_Sp_Del(

                                                    ref iAffectedRowsNo,
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText,
                                                    iDeleteRelatedData,
                                                    iReference);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";
            result += "\n}";
            return result;
        }


        [WebMethod (EnableSession = true)]
        [WebInvoke (Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod (ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_iUID (string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low ();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim ();
            iCode.ValidateClient validateClient = new iCode.ValidateClient (ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated ())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated ())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies (out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid (Data[0]);

            System.String iUID = null;
            if (Data[1].Length != 0)
                iUID =  (Data[1]);

            System.Guid? iAccountQID = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow) HttpContext.Current.Session["iAcc"];
            }
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks (Hallmark);

            try
            {
                #region iPrj_Tasks_Sp_Del  
                Tasks.iPrj_Tasks_Sp_iUID (
                    
                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    ref iUID,
                                                    iAccountQID,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iPrj_Att_Tasks_Qry (iQID);
            result += "\n}";
            return result;
        }

        [WebMethod (EnableSession = true)]
        [WebInvoke (Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod (ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_End (string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low ();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim ();
            iCode.ValidateClient validateClient = new iCode.ValidateClient (ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated ())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated ())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies (out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid (Data[0]);


            System.Guid? iAccountQID = null;

            System.String iModify = null;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = null;

            System.String iModifyDevice = null;

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks (Hallmark);

            try
            {
                #region iPrj_Tasks_Sp_Del  
                Tasks.iPrj_Tasks_Sp_End (

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iAccountQID,
                                                    iModify,
                                                    iModifyTime,
                                                    iModifySystem,
                                                    iModifyDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string iClass = "Success";

            if (iMessage > 0)
            {
                iClass = "Danger";
            }

            result = "{\"iClass\":\"" + iClass + "\", \"iMessage\":\"" + iMessageText + "\"}";
            return result;
        }

        [WebMethod (EnableSession = true)]
        [WebInvoke (Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod (ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_Start (string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low ();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim ();
            iCode.ValidateClient validateClient = new iCode.ValidateClient (ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated ())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated ())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies (out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid (Data[0]);


            System.Guid? iAccountQID = null;

            System.String iModify = null;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = null;

            System.String iModifyDevice = null;

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks (Hallmark);

            try
            {
                #region iPrj_Tasks_Sp_Del  
                Tasks.iPrj_Tasks_Sp_Start (

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iAccountQID,
                                                    iModify,
                                                    iModifyTime,
                                                    iModifySystem,
                                                    iModifyDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string iClass = "Success";

            if (iMessage > 0)
            {
                iClass = "Danger";
            }

            result = "{\"iClass\":\"" + iClass + "\", \"iMessage\":\"" + iMessageText + "\"}";
            return result;
        }

        [WebMethod (EnableSession = true)]
        [WebInvoke (Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod (ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_Finish (string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low ();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim ();
            iCode.ValidateClient validateClient = new iCode.ValidateClient (ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated ())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated ())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies (out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid (Data[0]);


            System.Guid? iAccountQID = null;

            System.String iModify = null;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = null;

            System.String iModifyDevice = null;

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks (Hallmark);

            try
            {
                #region iPrj_Tasks_Sp_Finish  
                Tasks.iPrj_Tasks_Sp_Finish (

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iAccountQID,
                                                    iModify,
                                                    iModifyTime,
                                                    iModifySystem,
                                                    iModifyDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string iClass = "Success";

            if (iMessage > 0)
            {
                iClass = "Danger";
            }

            result = "{\"iClass\":\"" + iClass + "\", \"iMessage\":\"" + iMessageText + "\"}";
            return result;
        }

        [WebMethod (EnableSession = true)]
        [WebInvoke (Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod (ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Tasks_Sp_Cancel (string[] Credential, string[] Data)
        {
            string result = "";
            #region Security
            string MachineName = HttpContext.Current.Server.MachineName;

            iCore.Encryption.String.Low low = new iCore.Encryption.String.Low ();

            string ClientHallmark = Credential[0];
            string ClientMachineName = Credential[1];
            string UserName = Credential[2].Trim ();
            iCode.ValidateClient validateClient = new iCode.ValidateClient (ClientHallmark, ClientMachineName, UserName);

            if (!validateClient.IsValidated ())
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + ClientHallmark + "\"}";
                return result;
            }


            try
            {
                if (!validateClient.IsUserValidated ())
                {
                    result = "{\"iClass\":\"Danger\", \"iMessage\":\"Security " + UserName + ".\"}";
                    return result;
                }
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Warning\", \"iMessage\":\"Error in application " + e.Message + "\"}";
                return result;
            }
            #endregion

            languages.ReadCookies (out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid (Data[0]);


            System.Guid? iAccountQID = null;

            System.String iModify = null;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = null;

            System.String iModifyDevice = null;

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks (Hallmark);

            try
            {
                #region iPrj_Tasks_Sp_Cancel  
                Tasks.iPrj_Tasks_Sp_Cancel (

                                                    iSession,
                                                    iLang,
                                                    ref iProcess,
                                                    iQID,
                                                    iAccountQID,
                                                    iModify,
                                                    iModifyTime,
                                                    iModifySystem,
                                                    iModifyDevice,
                                                    iUser,
                                                    ref iMessage,
                                                    ref iMessageText);
                #endregion
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            string iClass = "Success";

            if (iMessage > 0)
            {
                iClass = "Danger";
            }

            result = "{\"iClass\":\"" + iClass + "\", \"iMessage\":\"" + iMessageText + "\"}";
            return result;
        }

        string Get_iPrj_Att_Tasks_Qry(System.Guid? iQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? TypeQID = null;
            System.Guid? CreatedByQID = null;
            System.Guid? InChargeQID = null;
            System.Guid? TeamQID = null;
            System.Guid? ManagerQID = null;
            System.Guid? ProjectQID = null;
            System.Guid? StageQID = null;
            System.Guid? TaskQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Top = null;
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Prj.iPrj_Tasks Tasks = new iCore.Prj.iPrj_Tasks(Hallmark);


            try
            {
                Tasks.iPrj_Tasks_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    iQID,
                    TypeQID,
                    CreatedByQID,
                    InChargeQID,
                    TeamQID,
                    ManagerQID,
                    ProjectQID,
                    StageQID,
                    TaskQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Top,
                    Where,
                    Keyword,
                    Order);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Tasks.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Tasks.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        bool AcceptLocalizations(string name)
        {
            bool result = false;
            switch (name)
            {
                case "ColumnName": result = true; break;
                case "DataText": result = true; break;
                case "LanguageCultureQID_iUID": result = true; break;
                default: result = false; break;
            }
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "TypeQID": result = true; break;
                case "TypeQID_Name": result = true; break;
                case "CreatedByQID": result = true; break;
                case "CreatedByQID_Name": result = true; break;
                case "CreatedByNotes": result = true; break;
                case "Description": result = true; break;
                case "StartDateTime": result = true; break;
                case "PlannedTime": result = true; break;
                case "DatePart": result = true; break;
                case "Start": result = true; break;
                case "End": result = true; break;
                case "InChargeQID": result = true; break;
                case "InChargeQID_Name": result = true; break;
                case "InChargeNotes": result = true; break;
                case "TeamQID": result = true; break;
                case "TeamQID_Name": result = true; break;
                case "ManagerQID": result = true; break;
                case "ManagerQID_Name": result = true; break;
                case "ContactQID": result = true; break;
                case "ManagerNotes": result = true; break;
                case "ProjectQID": result = true; break;
                case "ProjectQID_Name":result = true;break;
                case "StageQID": result = true; break;
                case "StageQID_Name": result = true; break;
                case "Canceled": result = true; break;
                case "Finished": result = true; break;
                case "Cost": result = true; break;
                case "TaskQID": result = true; break;
                case "TaskQID_Description": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "Status": result = true; break;
                case "Lifetime": result = true; break;
                case "PlannedDate": result = true; break;
                case "Delayed": result = true; break;
                case "Reference": result = true; break;
                case "ReferenceDate": result = true; break;
                case "Priority": result = true; break;
                case "IsRecurring": result = true; break;
                case "SourceEmployeeQID": result = true; break;
                case "EmployeeQID": result = true; break;
                case "SourceLocationQID": result = true; break;
                case "LocationQID": result = true; break;
                case "SourceContactQID": result = true; break;

                default: result = false; break;
            }
            return result;
        }
    }
}
