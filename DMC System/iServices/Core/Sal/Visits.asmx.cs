using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.Sal
{
    /// <summary>
    /// Summary description for Visits
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Visits : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Visits()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "PlanQID": result = true; break;
                case "SID": result = true; break;
                case "iUID": result = true; break;
                case "CoordinatorQID": result = true; break;
                case "CustomerQID": result = true; break;
                case "ContactQID": result = true; break;
                case "TerritoryQID": result = true; break;
                case "ObjectiveQID": result = true; break;
                case "ObjectiveNotes": result = true; break;
                case "ResultQID": result = true; break;
                case "ResultNotes": result = true; break;
                case "StartTime": result = true; break;
                case "EndTime": result = true; break;
                case "TimeVariant": result = true; break;
                case "CheckIn": result = true; break;
                case "CheckOut": result = true; break;
                case "Notes": result = true; break;
                case "Description": result = true; break;
                case "Evaluation": result = true; break;
                case "Reviewed": result = true; break;
                case "Accepted": result = true; break;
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
                case "iLangObjectiveNotes": result = true; break;
                case "iLangResultNotes": result = true; break;
                case "iLangNotes": result = true; break;
                case "iLangDescription": result = true; break;
                case "ResultQID_Name": result = true; break;
                case "iLangResultQID_Name": result = true; break;
                case "ObjectiveQID_Name": result = true; break;
                case "iLangObjectiveQID_Name": result = true; break;
                case "PlanQID_Name": result = true; break;
                case "iLangPlanQID_Name": result = true; break;
                case "CoordinatorQID_iUID": result = true; break;
                case "CoordinatorQID_ContactQID_Name": result = true; break;
                case "iLangCoordinatorQID_iUID": result = true; break;
                case "CustomerQID_Notes": result = true; break;
                case "iLangCustomerQID_Notes": result = true; break;
                case "ContactQID_Name": result = true; break;
                case "iLangContactQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "DepartmentSID": result = true; break;
                default: result = false; break;
            }
            return result;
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

            #region Paramater

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.Guid? CustomerQID = null;
            if (Data[3].Length != 0)
                CustomerQID = new Guid(Data[3]);

            System.Int32? DepartmentSID = null;
            if (Data[4].Length != 0)
                DepartmentSID = Convert.ToInt32(Data[4]);

            System.Guid? TerritoryQID = null;
            if (Data[5].Length != 0)
                TerritoryQID = new Guid(Data[5]);

            System.Guid? ContactQID = null;
            if (Data[6].Length != 0)
                ContactQID = new Guid(Data[6]);

            System.Guid? ObjectiveQID = null;
            if (Data[7].Length != 0)
                ObjectiveQID = new Guid(Data[7]);
            
           System.Guid? ResultQID = null;
            if (Data[8].Length != 0)
                ResultQID = new Guid(Data[8]);

            System.Guid? ExceptionQID = null;
            if (Data[9].Length != 0)
                ExceptionQID = new Guid(Data[9]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Visits.GetOrigin(
                    PlanQID,
                    SID,
                    CoordinatorQID,
                    CustomerQID,
                    DepartmentSID,
                    TerritoryQID,
                    ContactQID,
                    ObjectiveQID,
                    ResultQID,
                    ExceptionQID,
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.Guid? CustomerQID = null;
            if (Data[3].Length != 0)
                CustomerQID = new Guid(Data[3]);

            System.Int32? DepartmentSID = null;
            if (Data[4].Length != 0)
                DepartmentSID = Convert.ToInt32(Data[4]);

            System.Guid? TerritoryQID = null;
            if (Data[5].Length != 0)
                TerritoryQID = new Guid(Data[5]);

            System.Guid? ContactQID = null;
            if (Data[6].Length != 0)
                ContactQID = new Guid(Data[6]);

            System.Guid? ObjectiveQID = null;
            if (Data[7].Length != 0)
                ObjectiveQID = new Guid(Data[7]);

            System.Guid? ResultQID = null;
            if (Data[8].Length != 0)
                ResultQID = new Guid(Data[8]);

            System.Guid? ExceptionQID = null;
            if (Data[9].Length != 0)
                ExceptionQID = new Guid(Data[9]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = Visits.GetView(
                    PlanQID,
                    SID,
                    CoordinatorQID,
                    CustomerQID,
                    DepartmentSID,
                    TerritoryQID,
                    ContactQID,
                    ObjectiveQID,
                    ResultQID,
                    ExceptionQID,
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
        public string Sal_Visits_Qry(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);


            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.Guid? CustomerQID = null;
            if (Data[3].Length != 0)
                CustomerQID = new Guid(Data[3]);

            System.Guid? TerritoryQID = null;
            if (Data[4].Length != 0)
                TerritoryQID = new Guid(Data[4]);


            System.Guid? ContactQID = null;
            if (Data[5].Length != 0)
                ContactQID = new Guid(Data[5]);

            System.Guid? ObjectiveQID = null;
            if (Data[6].Length != 0)
                ObjectiveQID = new Guid(Data[6]);

            System.Guid? ResultQID = null;
            if (Data[6].Length != 0)
                ResultQID = new Guid(Data[6]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[7].Length != 0)
                Top = Data[7];

            System.String Where = null;
            if (Data[8].Length != 0)
                Where = Data[8];


            System.String Keyword = null;
            if (Data[9].Length != 0)
                Keyword = Data[9];


            System.String Order = null;
            if (Data[10].Length != 0)
                Order = Data[10];


            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            try
            {
                Visits.iSal_Visits_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    SID,
                    CoordinatorQID,
                    CustomerQID,
                    TerritoryQID,
                    ContactQID,
                    ObjectiveQID,
                    ResultQID,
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

            #region TotalRecordsNo
            int TotalRecordsNo = 0;

            try
            {
                #region iSal_Visits_Fn_Count  
                TotalRecordsNo = Visits.iSal_Visits_Fn_Count(PlanQID,SID);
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
                #region iSal_Visit_Plan_Sp_Qry_Count
                Visits.iSal_Visits_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     PlanQID,
                                     SID,
                                     CoordinatorQID,
                                     CustomerQID,
                                     ContactQID,
                                     ObjectiveQID,
                                     ResultQID,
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

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;


            foreach (System.Data.DataRow dr in Visits.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Visits.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata;

                    if (dc.ColumnName == "StartTime" || dc.ColumnName == "EndTime")
                        fielddata = Convert.ToDateTime(dr[dc.ColumnName]).ToString("yyyy-MM-dd HH:mm");
                    else
                        fielddata = formatDataType.GetValue(dr[dc.ColumnName]);

                    row.Add(dc.ColumnName, fielddata);
                }

                rows.Add(row);
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += ",\"TotalRecordsNo\":";
            result += TotalRecordsNo.ToString();
            result += ",\"RecordsNo\":";
            result += RecordsNo.ToString();
            result += ",\"ResultOfRecords\":";
            result += ResultOfRecords.ToString();
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Visits_Ins(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String iUID = null;
            if (Data[2].Length != 0)
                iUID = Data[2];

            System.Guid? CoordinatorQID = null;
            if (Data[3].Length != 0)
                CoordinatorQID = new Guid(Data[3]);

            System.Guid? CustomerQID = null;
            if (Data[4].Length != 0)
                CustomerQID = new Guid(Data[4]);

            
            System.Int32? DepartmentSID = null;
            if (Data[5].Length != 0)
                DepartmentSID = Convert.ToInt32(Data[5]);

            System.Guid? TerritoryQID = null;
            if (Data[6].Length != 0)
                TerritoryQID = new Guid(Data[6]);

            System.Guid? ContactQID = null;
            if (Data[7].Length != 0)
                ContactQID = new Guid(Data[7]);

            System.Guid? ObjectiveQID = null;
            if (Data[8].Length != 0)
                ObjectiveQID = new Guid(Data[8]);

            System.String ObjectiveNotes = null;
            if (Data[9].Length != 0)
                ObjectiveNotes = Data[9];

            System.Guid? ResultQID = null;
            if (Data[10].Length != 0)
                ResultQID = new Guid(Data[10]);

            System.String ResultNotes = null;
            if (Data[11].Length != 0)
                ResultNotes = Data[11];

            System.DateTime? StartTime = null;
            if (Data[12].Length != 0)
                StartTime = Convert.ToDateTime(Data[12]);

            System.DateTime? EndTime = null;
            if (Data[13].Length != 0)
                EndTime = Convert.ToDateTime(Data[13]);

            System.Decimal? TimeVariant = null;
            if (Data[14].Length != 0)
                TimeVariant = Convert.ToDecimal(Data[14]);

            System.DateTime? CheckIn = null;
            if (Data[15].Length != 0)
                CheckIn = Convert.ToDateTime(Data[15]);

            System.DateTime? CheckOut = null;
            if (Data[16].Length != 0)
                CheckOut = Convert.ToDateTime(Data[16]);

            System.String Notes = null;
            if (Data[17].Length != 0)
                Notes = Data[17];

            System.String Description = null;
            if (Data[18].Length != 0)
                Description = Data[18];

            System.Decimal? Evaluation = null;
            if (Data[19].Length != 0)
                Evaluation = Convert.ToDecimal(Data[19]);

            System.Boolean? Reviewed = null;
            if (Data[20].Length != 0)
                Reviewed = Convert.ToBoolean(Data[20]);

            System.Boolean? Accepted = null;
            if (Data[21].Length != 0)
                Accepted = Convert.ToBoolean(Data[21]);

            System.Guid? ExceptionQID = null;
            if (Data[22].Length != 0)
                ExceptionQID = new Guid(Data[22]);

            System.String ExceptionNotes = null;
            if (Data[23].Length != 0)
                ExceptionNotes = Data[23];

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iSal-Visits";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            try
            {
                Visits.iSal_Visits_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    ref SID,
                    iUID,
                    CoordinatorQID,
                    CustomerQID,
                    DepartmentSID,
                    TerritoryQID,
                    ContactQID,
                    ObjectiveQID,
                    ObjectiveNotes,
                    ResultQID,
                    ResultNotes,
                    StartTime,
                    EndTime,
                    TimeVariant,
                    CheckIn,
                    CheckOut,
                    Notes,
                    Description,
                    Evaluation,
                    Reviewed,
                    Accepted,
                    ExceptionQID,
                    ExceptionNotes,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Visits_Qry(PlanQID,SID);
            result += "\n}";
            return result;
        }

        string Get_iSal_Visits_Qry(System.Guid? PlanQID, System.Int32? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;

            System.Guid? CoordinatorQID = null;
            System.Guid? CustomerQID = null;
            System.Guid? ContactQID = null;
            System.Guid? ObjectiveQID = null;
            System.Guid? ResultQID = null;
            System.Guid? TerritoryQID = null;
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
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            try
            {
                Visits.iSal_Visits_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    SID,
                    CoordinatorQID,
                    CustomerQID,
                    TerritoryQID,
                    ContactQID,
                    ObjectiveQID,
                    ResultQID,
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


            foreach (System.Data.DataRow dr in Visits.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Visits.Columns)
                {
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }
            result += Js.Serialize(rows);
            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Visits_upd(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Guid? PlanQIDOld = null;
            if (Data[1].Length != 0)
                PlanQIDOld = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Int32? SIDOld = null;
            if (Data[3].Length != 0)
                SIDOld = Convert.ToInt32(Data[3]);

            System.String iUID = null;
            if (Data[4].Length != 0)
                iUID = Data[4];

            System.Guid? CoordinatorQID = null;
            if (Data[5].Length != 0)
                CoordinatorQID = new Guid(Data[5]);

            System.Guid? CustomerQID = null;
            if (Data[6].Length != 0)
                CustomerQID = new Guid(Data[6]);

            System.Int32? DepartmentSID = null;
            if (Data[7].Length != 0)
                DepartmentSID = Convert.ToInt32(Data[7]);

            System.Guid? TerritoryQID = null;
            if (Data[8].Length != 0)
                TerritoryQID = new Guid(Data[8]);

            System.Guid? ContactQID = null;
            if (Data[9].Length != 0)
                ContactQID = new Guid(Data[9]);

            System.Guid? ObjectiveQID = null;
            if (Data[10].Length != 0)
                ObjectiveQID = new Guid(Data[10]);

            System.String ObjectiveNotes = null;
            if (Data[11].Length != 0)
                ObjectiveNotes = Data[11];

            System.Guid? ResultQID = null;
            if (Data[12].Length != 0)
                ResultQID = new Guid(Data[12]);

            System.String ResultNotes = null;
            if (Data[13].Length != 0)
                ResultNotes = Data[13];

            System.DateTime? StartTime = null;
            if (Data[14].Length != 0)
                StartTime = Convert.ToDateTime(Data[14]);

            System.DateTime? EndTime = null;
            if (Data[15].Length != 0)
                EndTime = Convert.ToDateTime(Data[15]);

            System.Decimal? TimeVariant = null;
            if (Data[16].Length != 0)
                TimeVariant = Convert.ToDecimal(Data[16]);

            System.DateTime? CheckIn = null;
            if (Data[17].Length != 0)
                CheckIn = Convert.ToDateTime(Data[17]);

            System.DateTime? CheckOut = null;
            if (Data[18].Length != 0)
                CheckOut = Convert.ToDateTime(Data[18]);


            System.String Notes = null;
            if (Data[19].Length != 0)
                Notes = Data[19];

            System.String Description = null;
            if (Data[20].Length != 0)
                Description = Data[20];

            System.Decimal? Evaluation = null;
            if (Data[21].Length != 0)
                Evaluation = Convert.ToDecimal(Data[21]);

            System.Boolean? Reviewed = null;
            if (Data[22].Length != 0)
                Reviewed = Convert.ToBoolean(Data[22]);

            System.Boolean? Accepted = null;
            if (Data[23].Length != 0)
                Accepted = Convert.ToBoolean(Data[23]);

            System.Guid? ExceptionQID = null;
            if (Data[24].Length != 0)
                ExceptionQID = new Guid(Data[24]);

            System.String ExceptionNotes = null;
            if (Data[25].Length != 0)
                ExceptionNotes = Data[25];

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iSal-Visits";

            System.String iModifyDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            try
            {
                Visits.iSal_Visits_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    PlanQIDOld,
                    SID,
                    SIDOld,
                    iUID,
                    CoordinatorQID,
                    CustomerQID,
                    DepartmentSID,
                    TerritoryQID,
                    ContactQID,
                    ObjectiveQID,
                    ObjectiveNotes,
                    ResultQID,
                    ResultNotes,
                    StartTime,
                    EndTime,
                    TimeVariant,
                    CheckIn,
                    CheckOut,
                    Notes,
                    Description,
                    Evaluation,
                    Reviewed,
                    Accepted,
                    ExceptionQID,
                    ExceptionNotes,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + Visits.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Visits_Qry(PlanQID, SID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Visits_del(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;

            if (Data[2].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[2]);

            System.Int32? iReference = null;
            if (Data[3].Length != 0)
                iReference = Convert.ToInt32(Data[3]);

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion
           
            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            try
            {
                Visits.iSal_Visits_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    SID,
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


            foreach (System.Data.DataRow dr in Visits.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Visits.Columns)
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
        public string Sal_Visits_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);

            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);


            System.Guid? CoordinatorQID = null;
            if (Data[2].Length != 0)
                CoordinatorQID = new Guid(Data[2]);

            System.Guid? CustomerQID = null;
            if (Data[3].Length != 0)
                CustomerQID = new Guid(Data[3]);

            System.Guid? ContactQID = null;
            if (Data[4].Length != 0)
                ContactQID = new Guid(Data[4]);

            System.Guid? ObjectiveQID = null;
            if (Data[5].Length != 0)
                ObjectiveQID = new Guid(Data[5]);

            System.Guid? ResultQID = null;
            if (Data[6].Length != 0)
                ResultQID = new Guid(Data[6]);
            
            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[7].Length != 0)
                Where = Data[7];

            System.String Keyword = null;
            if (Data[8].Length != 0)
                Keyword = Data[8];

            System.Int32? NoOfRecords = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);
            try
            {
                Visits.iSal_Visits_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    SID,
                    CoordinatorQID,
                    CustomerQID,
                    ContactQID,
                    ObjectiveQID,
                    ResultQID,
                    iAccountQID,
                    iUser,
                    ref iMessage,
                    ref iMessageText,
                    Where,
                    Keyword,
                    ref NoOfRecords);

            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            JavaScriptSerializer Js = new JavaScriptSerializer();
            Js.MaxJsonLength = Int32.MaxValue;
            List<Dictionary<string, string>> rows = new List<Dictionary<string, string>>();
            Dictionary<string, string> row;

            foreach (System.Data.DataRow dr in Visits.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in Visits.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;
                    row.Add(dc.ColumnName, dr[dc.ColumnName].ToString());
                }

                rows.Add(row);
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\"";

            result += Js.Serialize(rows);
            result += "\n}";

            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Visits_Reviwed(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);


            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? iAccountQID = null;

            System.String iEntry = UserName;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrT-week-Plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];
            
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            try
            {
                Visits.iSal_Visits_Sp_Reviewed(
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    SID,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + Visits.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Visits_Qry(PlanQID, SID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Visits_Accepted(string[] Credential, string[] Data)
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

            System.Guid? PlanQID = null;
            if (Data[0].Length != 0)
                PlanQID = new Guid(Data[0]);


            System.Int32? SID = null;
            if (Data[1].Length != 0)
                SID = Convert.ToInt32(Data[1]);

            System.Guid? iAccountQID = null;

            System.String iEntry = UserName;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "DMS-iHrT-week-Plans";

            System.String iEntryDevice = HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.iSal.iSal_Visits Visits = new iCore.iSal.iSal_Visits(Hallmark);

            try
            {
                Visits.iSal_Visits_Sp_Accepted(
                    iSession,
                    iLang,
                    ref iProcess,
                    PlanQID,
                    SID,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + Visits.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Visits_Qry(PlanQID, SID);
            result += "\n}";
            return result;

        }
    }
}
