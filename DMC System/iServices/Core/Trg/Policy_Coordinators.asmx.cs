using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.Trg
{
    /// <summary>
    /// Summary description for Account_Analytical_Units
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Policy_Coordinators : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Policy_Coordinators()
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
           // System.Guid? iQID, System.Guid? PeriodQID, System.Guid? iAccountQID
            #region Paramater
            System.Guid? PolicyQID = null;
            if(Data[0].Length != 0)
                PolicyQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? CoordinatorQID = null;
            if (Data[1].Length != 0)
                CoordinatorQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;
            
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

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = policy_coordinators.GetOrigin(
                    PolicyQID,
                    PeriodQID,
                    CoordinatorQID,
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

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "PolicyQID": result = true; break;
                case "PeriodQID": result = true; break;
                case "CoordinatorQID": result = true; break;
                case "iUID": result = true; break;
                case "StartDate": result = true; break;
                case "EndDate": result = true; break;
                case "IsActivated": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Planned": result = true; break;
                case "Actual": result = true; break;
                case "MotivatePct": result = true; break;
                case "Achievement": result = true; break;
                case "TimePct": result = true; break;
                case "PlannedTimePct": result = true; break;
                case "ActualTimePct": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangiUID": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "PeriodQID_Name": result = true; break;
                case "iLangPeriodQID_Name": result = true; break;
                case "PolicyQID_Name": result = true; break;
                case "iLangPolicyQID_Name": result = true; break;
                case "CoordinatorQID_Name": result = true; break;
                case "iLangCoordinatorQID_Name": result = true; break;
                case "CoordinatorQID_iUID": result = true; break;
                case "iLangCoordinatorQID_iUID": result = true; break;
                default: result = false; break;
            }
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
            System.Guid? PolicyQID = null;
            if (Data[0].Length != 0)
                PolicyQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? CoordinatorQID = null;
            if (Data[1].Length != 0)
                CoordinatorQID = new Guid(Data[1]);

            System.Guid? iAccountQID = null;

            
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

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);

            string iMessageText = "";

            try
            {
                 policy_coordinators.GetView(
                    PolicyQID,
                    PeriodQID,
                    CoordinatorQID,
                    iAccountQID);
                iMessageText = "Number of effected rows is " + policy_coordinators.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policy_coordinators.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_coordinators.Columns)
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
        public string iTrg_Policy_Coordinators_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? PolicyQID = null;
            if (Data[0].Length != 0)
                PolicyQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);


            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[3].Length != 0)
                Top = Data[3];

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];


            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];


            System.String Order = null;
            if (Data[6].Length != 0)
                Order = Data[6];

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

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);

            try
            {
                policy_coordinators.iTrg_Policy_Coordinators_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             PolicyQID,
             PeriodQID,
             CoordinatorQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in policy_coordinators.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_coordinators.Columns)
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
        public string iTrg_Policy_Coordinators_Sp_Qry_Count(string[] Credential, string[] Data)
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


            System.Guid? PolicyQID = null;
            if (Data[3].Length != 0)
                PolicyQID = new Guid(Data[3]);
            
            System.Guid? PeriodQID = null;
            if (Data[4].Length != 0)
                PeriodQID = new Guid(Data[4]);

            System.Guid? CoordinatorQID = null;
            if (Data[4].Length != 0)
                CoordinatorQID = new Guid(Data[4]);

            System.Guid? iAccountQID = null;

            System.String iUser = HttpContext.Current.User.Identity.Name; ;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.String Where = null;
            System.String Keyword = null;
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
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);


            try
            {
                policy_coordinators.iTrg_Policy_Coordinators_Sp_Qry_Count(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             PolicyQID,
             PeriodQID,
             CoordinatorQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Where,
             Keyword,
             ref NoOfRecords);
                iMessageText = "Number of effected rows is " + NoOfRecords.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }




            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += "\n}";

            return NoOfRecords.ToString();

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policies_Details_Sp_Qry(string[] Credential, string[] Data)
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
            System.Int32? iProcess = null;

            System.Guid? iQID = null;
            if (Data[0].Length != 0)
                iQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = null;
            if (Data[2].Length != 0)
                Top = Data[2];

            System.String Where = null;
            if (Data[3].Length != 0)
                Where = Data[3];


            System.String Keyword = null;
            if (Data[4].Length != 0)
                Keyword = Data[4];


            System.String Order = null;
            if (Data[5].Length != 0)
                Order = Data[5];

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

            iCore.Trg.iTrg_Policies policies = new iCore.Trg.iTrg_Policies(Hallmark);

            try
            {
                policies.iTrg_Policies_Sp_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             iQID,
             PeriodQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
                if (iMessageText != null)
                    iMessageText = "Number of effected rows is " + iAffectedRowsNo.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            #region policies
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policies.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policies.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    row.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                rows.Add(row);
            }
            #endregion

            iCore.Trg.iTrg_Policy_Details policy_details = new iCore.Trg.iTrg_Policy_Details(Hallmark);

            #region Policy_Details
            policy_details.iTrg_Policy_Details_Sp_Qry(ref iAffectedRowsNo,
                                        iSession,
                                        iLang,
                                        ref iProcess, null, null, iAccountQID, UserName, ref iMessage, ref iMessageText, Top, Where, Keyword, Order);

            List<Dictionary<string, string>> detailrows = new List<Dictionary<string, string>>();
            Dictionary<string, string> detailrow;


            foreach (System.Data.DataRow dr in policy_details.Rows)
            {
                detailrow = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_details.Columns)
                {
                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    detailrow.Add(dc.ColumnName, formatDataType.GetValue(dr[dc.ColumnName]));
                }

                detailrows.Add(detailrow);
            }
            #endregion

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\n\"iDataDetails\":";
            result += Js.Serialize(detailrows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policy_Coordinators_Sp_Ins(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? PolicyQID = null;
            if (Data[0].Length != 0)
                PolicyQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.String iUID = null;
            if (Data[3].Length != 0)
                iUID = Data[3];

            System.DateTime? StartDate = null;
            if (Data[4].Length != 0)
                StartDate = Convert.ToDateTime(Data[4]);

            System.DateTime? EndDate = null;
            if (Data[5].Length != 0)
                EndDate = Convert.ToDateTime(Data[5]);

            System.Boolean? IsActivated = null;
            if (Data[6].Length != 0)
                IsActivated = Convert.ToBoolean(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Decimal? Planned = null;
            if (Data[8].Length != 0)
                Planned = Convert.ToDecimal(Data[8]);

            System.Decimal? MotivatePct = null;
            if (Data[9].Length != 0)
                MotivatePct = Convert.ToDecimal(Data[9]);

            System.Decimal? Achievement = null;
            if (Data[10].Length != 0)
                Achievement = Convert.ToDecimal(Data[10]);

            System.Guid? iAccountQID = null;

            System.String iEntry = null;
            if (Data[11].Length != 0)
                iEntry = Data[11];

            System.DateTime? iEntryTime = null;
            if (Data[12].Length != 0)
                iEntryTime = Convert.ToDateTime(Data[12]);

            System.String iEntrySystem = null;
            if (Data[13].Length != 0)
                iEntrySystem = Data[13];
            System.Data.DataRow iAcc;

            System.String iEntryDevice = null;
            if (Data[14].Length != 0)
                iEntryDevice = Data[14];


            System.String iUser = null;
            if (Data[15].Length != 0)
                iUser = Data[15];

            System.Int32? iMessage = null;
            System.String iMessageText = null;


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

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);


            try
            {
                policy_coordinators.iTrg_Policy_Coordinators_Sp_Ins(
                   iSession,
                   iLang,
                   ref iProcess,
                   PolicyQID,
                   PeriodQID,
                   CoordinatorQID,
                   iUID,
                   StartDate,
                   EndDate,
                   IsActivated,
                   CurrencyQID,
                   Planned,
                   MotivatePct,
                   Achievement,
                   iAccountQID,
                   iEntry,
                   iEntryTime,
                   iEntrySystem,
                   iEntryDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                iMessageText = "Number of effected rows is " + policy_coordinators.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }



            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Getpolicy_coordinators(PolicyQID, PeriodQID, CoordinatorQID);
            result += "\n}";

            return result;
        }


        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iTrg_Policy_Coordinators_Sp_Upd(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? PolicyQID = null;
            if (Data[0].Length != 0)
                PolicyQID = new Guid(Data[0]);


            System.Guid? PolicyQIDOld = null;
            if (Data[1].Length != 0)
                PolicyQIDOld = new Guid(Data[1]);

            System.Guid? PeriodQID = null;
            if (Data[2].Length != 0)
                PeriodQID = new Guid(Data[2]);

            System.Guid? PeriodQIDOld = null;
            if (Data[3].Length != 0)
                PeriodQIDOld = new Guid(Data[3]);

            System.Guid? CoordinatorQID = null;
            if (Data[4].Length != 0)
                CoordinatorQID = new Guid(Data[4]);

            System.Guid? CoordinatorQIDOld = null;
            if (Data[5].Length != 0)
                CoordinatorQIDOld = new Guid(Data[5]);

            System.String iUID = null;
            if (Data[6].Length != 0)
                iUID = Data[6];

            System.DateTime? StartDate = null;
            if (Data[7].Length != 0)
                StartDate = Convert.ToDateTime(Data[7]);

            System.DateTime? EndDate = null;
            if (Data[8].Length != 0)
                EndDate = Convert.ToDateTime(Data[8]);

            System.Boolean? IsActivated = null;
            if (Data[9].Length != 0)
                IsActivated = Convert.ToBoolean(Data[9]);

            System.Guid? CurrencyQID = null;
            if (Data[10].Length != 0)
                CurrencyQID = new Guid(Data[10]);

            System.Decimal? Planned = null;
            if (Data[11].Length != 0)
                Planned = Convert.ToDecimal(Data[11]);

            System.Decimal? MotivatePct = null;
            if (Data[12].Length != 0)
                MotivatePct = Convert.ToDecimal(Data[12]);

            System.Decimal? Achievement = null;
            if (Data[13].Length != 0)
                Achievement = Convert.ToDecimal(Data[13]);

            System.Guid? iAccountQID = null;

            System.String iModify = null;
            if (Data[14].Length != 0)
                iModify = Data[14];

            System.DateTime? iModifyTime = null;
            if (Data[15].Length != 0)
                iModifyTime = Convert.ToDateTime(Data[15]);

            System.String iModifySystem = null;
            if (Data[16].Length != 0)
                iModifySystem = Data[16];
            System.Data.DataRow iAcc;

            System.String iModifyDevice = null;
            if (Data[17].Length != 0)
                iModifyDevice = Data[17];


            System.String iUser = null;
            if (Data[18].Length != 0)
                iUser = Data[18];

            System.Int32? iMessage = null;
            System.String iMessageText = null;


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

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);


            try
            {
                policy_coordinators.iTrg_Policy_Coordinators_Sp_Upd(
                   iSession,
                   iLang,
                   ref iProcess,
                   PolicyQID,
                   PolicyQIDOld,
                   PeriodQID,
                   PeriodQIDOld,
                   CoordinatorQID,
                   CoordinatorQIDOld,
                   iUID,
                   StartDate,
                   EndDate,
                   IsActivated,
                   CurrencyQID,
                   Planned,
                   MotivatePct,
                   Achievement,
                   iAccountQID,
                   iModify,
                   iModifyTime,
                   iModifySystem,
                   iModifyDevice,
                   iUser,
                   ref iMessage,
                   ref iMessageText);
                iMessageText = "Number of effected rows is " + policy_coordinators.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policy_coordinators.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_coordinators.Columns)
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
        public string iTrg_Policy_Coordinators_Sp_Del(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? PolicyQID = null;
            if (Data[0].Length != 0)
                PolicyQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;
            if (Data[4].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[4]);

            System.Int32? iReference = null;
            if (Data[5].Length != 0)
                iReference = Convert.ToInt32(Data[5]);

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
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);


            try
            {
                policy_coordinators.iTrg_Policy_Coordinators_Sp_Del(
             iSession,
             iLang,
             ref iProcess,
             PolicyQID,
             PeriodQID,
             CoordinatorQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             iDeleteRelatedData,
             iReference);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policy_coordinators.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_coordinators.Columns)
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
        public string iTrg_Policy_Coordinators_Sp_Calc(string[] Credential, string[] Data)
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
            System.Guid? iSession = null;

            System.String iLang = this.LanguageCode;

            System.Int32? iProcess = null;


            System.Guid? PolicyQID = null;
            if (Data[0].Length != 0)
                PolicyQID = new Guid(Data[0]);

            System.Guid? PeriodQID = null;
            if (Data[1].Length != 0)
                PeriodQID = new Guid(Data[1]);

                System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.Guid? iAccountQID = null;
            System.String iUser = null;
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

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);


            try
            {
                policy_coordinators.iTrg_Policy_Coordinators_Sp_Calc(
             iSession,
             iLang,
             ref iProcess,
             PolicyQID,
             PeriodQID,
             CoordinatorQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText);
             
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policy_coordinators.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_coordinators.Columns)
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

        string Getpolicy_coordinators(System.Guid? PolicyQID, System.Guid? PeriodQID, System.Guid? CoordinatorQID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            //System.Guid? PolicyQID = null;
            //System.Guid? PeriodQID = null;
            System.Guid? iAccountQID = null;
            System.String iUser = HttpContext.Current.User.Identity.Name;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Top = "Top 1";
            System.String Where = null;
            System.String Keyword = null;
            System.String Order = null;
            System.Data.DataRow iAcc;
            iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.Trg.iTrg_Policy_Coordinators policy_coordinators = new iCore.Trg.iTrg_Policy_Coordinators(Hallmark);

            policy_coordinators.iTrg_Policy_Coordinators_Sp_Qry(
               ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             PolicyQID,
             PeriodQID,
             CoordinatorQID,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
            JavaScriptSerializer Js = new JavaScriptSerializer();
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in policy_coordinators.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in policy_coordinators.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }



    }
}
