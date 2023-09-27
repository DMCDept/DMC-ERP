using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.HR_Sal
{
    /// <summary>
    /// Summary description for Employee_Elements
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Employee_Elements : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Employee_Elements()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "EmployeeQID": result = true; break;
                case "ElementQID": result = true; break;
                case "SID": result = true; break;
                case "StartDate": result = true; break;
                case "EndDate": result = true; break;
                case "Formula": result = true; break;
                case "CurrencyQID": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "Balance": result = true; break;
                case "LocalBalance": result = true; break;
                case "Stopped": result = true; break;
                case "Canceled": result = true; break;
                case "Notes": result = true; break;
                case "iAccountQID": result = true; break;
                case "iEntry": result = true; break;
                case "iEntryTime": result = true; break;
                case "iEntrySystem": result = true; break;
                case "iEntryDevice": result = true; break;
                case "iModify": result = true; break;
                case "iModifyTime": result = true; break;
                case "iModifySystem": result = true; break;
                case "iModifyDevice": result = true; break;
                case "iLangFormula": result = true; break;
                case "iLangNotes": result = true; break;
                case "EmployeeQID_iUID": result = true; break;
                case "iLangEmployeeQID_iUID": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "iLangCurrencyQID_Name": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
                case "ElementQID_Name": result = true; break;
                case "iLangElementQID_Name": result = true; break;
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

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

            iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrS_Employee_Elements.GetOrigin(
                    EmployeeQID,
                    ElementQID,
                    SID,
                    CurrencyQID,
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);


            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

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

            iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrS_Employee_Elements.GetView(
                   EmployeeQID,
                    ElementQID,
                    SID,
                    CurrencyQID,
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
        public string Sal_Employee_Elements_Qry(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[4].Length != 0)
                Top = Data[4];

            System.String Where = null;
            if (Data[5].Length != 0)
                Where = Data[5];


            System.String Keyword = null;
            if (Data[6].Length != 0)
                Keyword = Data[6];


            System.String Order = null;
            if (Data[7].Length != 0)
                Order = Data[7];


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

           iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
                    SID,
                    CurrencyQID,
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
                #region iHrT_elementivities_Fn_Count  
                TotalRecordsNo = iHrS_Employee_Elements.iHrS_Employee_Elements_Fn_Count(EmployeeQID, ElementQID, SID);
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
            int? NoOfRecords = 0;
            try
            {
                #region iHrS_Employee_Elements_Sp_Qry  
                iHrS_Employee_Elements.iHrS_Employee_Elements_Sp_Qry_Count(
                                    ref iAffectedRowsNo,
                                    iSession,
                                    iLang,
                                    ref iProcess,
                                    EmployeeQID,
                                    ElementQID,
                                    SID,
                                    CurrencyQID,
                                    iAccountQID,
                                    iUser,
                                    ref iMessage,
                                    ref iMessageText,
                                    Where,
                                    Keyword,
                                    ref NoOfRecords);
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


            foreach (System.Data.DataRow dr in iHrS_Employee_Elements.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Employee_Elements.Columns)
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
            result += NoOfRecords.ToString();
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Employee_Elements_Ins(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.DateTime? StartDate = null;
            if (Data[3].Length != 0)
                StartDate = Convert.ToDateTime(Data[3]);

            System.DateTime? EndDate = null;
            if (Data[4].Length != 0)
                EndDate = Convert.ToDateTime(Data[4]);

            System.String Formula = null;
            if (Data[5].Length != 0)
                Formula = Data[5];

            System.Guid? CurrencyQID = null;
            if (Data[6].Length != 0)
                CurrencyQID = new Guid(Data[6]);

            System.Decimal? Value = null;
            if (Data[7].Length != 0)
                Value = Convert.ToDecimal(Data[7]);

            System.Decimal? LocalValue = null;
            if (Data[8].Length != 0)
                LocalValue = Convert.ToDecimal(Data[8]);

            System.Decimal? Balance = null;
            if (Data[9].Length != 0)
                Balance = Convert.ToDecimal(Data[9]);

            System.Decimal? LocalBalance = null;
            if (Data[10].Length != 0)
                LocalBalance = Convert.ToDecimal(Data[10]);

            System.Boolean? Stopped = null;
            if (Data[11].Length != 0)
                Stopped = Convert.ToBoolean(Data[11]);

            System.Boolean? Canceled = null;
            if (Data[12].Length != 0)
                Canceled = Convert.ToBoolean(Data[12]);

            System.String Notes = null;
            if (Data[13].Length != 0)
                Notes = Data[13];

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
                result = "{\"iClass\":\"Warning\", \"iHrP_Yearsion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

           iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
                    SID,
                    StartDate,
                    EndDate,
                    Formula,
                    CurrencyQID,
                    Value,
                    LocalValue,
                    Balance,
                    LocalBalance,
                    Stopped,
                    Canceled,
                    Notes,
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
            result += Get_iSal_Employee_Elements_Qry(EmployeeQID,ElementQID,SID);
            result += "\n}";
            return result;
        }

        string Get_iSal_Employee_Elements_Qry(System.Guid? EmployeeQID,System.Guid? ElementQID, System.Int32? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);

            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? CurrencyQID = null;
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

           iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
                    SID,
                    CurrencyQID,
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


            foreach (System.Data.DataRow dr in iHrS_Employee_Elements.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Employee_Elements.Columns)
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
        public string Sal_Employee_Elements_upd(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? EmployeeQIDOld = null;
            if (Data[1].Length != 0)
                EmployeeQIDOld = new Guid(Data[1]);

            System.Guid? ElementQID = null;
            if (Data[2].Length != 0)
                ElementQID = new Guid(Data[2]);

            System.Guid? ElementQIDOld = null;
            if (Data[3].Length != 0)
                ElementQIDOld = new Guid(Data[3]);

            System.Int32? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt32(Data[4]);

            System.Int32? SIDOld = null;
            if (Data[5].Length != 0)
                SIDOld = Convert.ToInt32(Data[5]);

            System.DateTime? StartDate = null;
            if (Data[6].Length != 0)
                StartDate = Convert.ToDateTime(Data[6]);

            System.DateTime? EndDate = null;
            if (Data[7].Length != 0)
                EndDate = Convert.ToDateTime(Data[7]);

            System.String Formula = null;
            if (Data[8].Length != 0)
                Formula = Data[8];

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Decimal? Value = null;
            if (Data[10].Length != 0)
                Value = Convert.ToDecimal(Data[10]);

            System.Decimal? LocalValue = null;
            if (Data[11].Length != 0)
                LocalValue = Convert.ToDecimal(Data[11]);

            System.Decimal? Balance = null;
            if (Data[12].Length != 0)
                Balance = Convert.ToDecimal(Data[12]);

            System.Decimal? LocalBalance = null;
            if (Data[13].Length != 0)
                LocalBalance = Convert.ToDecimal(Data[13]);

            System.Boolean? Stopped = null;
            if (Data[14].Length != 0)
                Stopped = Convert.ToBoolean(Data[14]);

            System.Boolean? Canceled = null;
            if (Data[15].Length != 0)
                Canceled = Convert.ToBoolean(Data[15]);

            System.String Notes = null;
            if (Data[16].Length != 0)
                Notes = Data[16];

            System.Guid? iAccountQID = null;

            System.String iModify = UserName;

            System.DateTime? iModifyTime = DateTime.Now;

            System.String iModifySystem = "DMS-iHrT-week-Plans";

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

           iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    EmployeeQIDOld,
                    ElementQID,
                    ElementQIDOld,
                    SID,
                    SIDOld,
                    StartDate,
                    EndDate,
                    Formula,
                    CurrencyQID,
                    Value,
                    LocalValue,
                    Balance,
                    LocalBalance,
                    Stopped,
                    Canceled,
                    Notes,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrS_Employee_Elements.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Employee_Elements_Qry(EmployeeQID, ElementQID, SID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Employee_Elements_del(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);
            System.String iUser = null;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.Boolean? iDeleteRelatedData = null;

            if (Data[3].Length != 0)
                iDeleteRelatedData = Convert.ToBoolean(Data[3]);

            System.Int32? iReference = null;
            if (Data[4].Length != 0)
                iReference = Convert.ToInt32(Data[4]);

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

           iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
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


            foreach (System.Data.DataRow dr in iHrS_Employee_Elements.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Employee_Elements.Columns)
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
        public string Sal_Employee_Elements_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[4].Length != 0)
                Where = Data[4];

            System.String Keyword = null;
            if (Data[5].Length != 0)
                Keyword = Data[5];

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

           iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
                    SID,
                    CurrencyQID,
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

            foreach (System.Data.DataRow dr in iHrS_Employee_Elements.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrS_Employee_Elements.Columns)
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
        public string Sal_Employee_Elements_Presently_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[2].Length != 0)
                CurrencyQID = new Guid(Data[2]);


            System.DateTime? Date = null;
            if (Data[3].Length != 0)
                Date = Convert.ToDateTime(Data[3]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[4].Length != 0)
                Top = Data[4];

            System.String Where = null;
            if (Data[5].Length != 0)
                Where = Data[5];

            System.String Keyword = null;
            if (Data[6].Length != 0)
                Keyword = Data[6];

            System.String Order = null;
            if (Data[7].Length != 0)
                Order = Data[7];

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

            iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);
            System.Data.DataTable dataTable = new System.Data.DataTable();
            try
            {
                dataTable = iHrS_Employee_Elements.iHrS_Employee_Elements_Presently_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
                    CurrencyQID,
                    Date,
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
            Js.MaxJsonLength = Int32.MaxValue;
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
        public string Sal_Employee_Elements_Canceled(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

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

            iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Canceled(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
                    SID,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrS_Employee_Elements.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Employee_Elements_Qry(EmployeeQID, ElementQID, SID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string Sal_Employee_Elements_Stopped(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt32(Data[2]);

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

            iCore.HR.Sal.iHrS_Employee_Elements iHrS_Employee_Elements = new iCore.HR.Sal.iHrS_Employee_Elements(Hallmark);

            try
            {
                iHrS_Employee_Elements.iHrS_Employee_Elements_Stopped(
                    iSession,
                    iLang,
                    ref iProcess,
                    EmployeeQID,
                    ElementQID,
                    SID,
                    iAccountQID,
                    iEntry,
                    iEntryTime,
                    iEntrySystem,
                    iEntryDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrS_Employee_Elements.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }

            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iSal_Employee_Elements_Qry(EmployeeQID, ElementQID, SID);
            result += "\n}";
            return result;

        }

    }
}
