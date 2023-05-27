using System;
using System.Collections.Generic;
using System.Linq;
using System.ServiceModel.Web;
using System.Web;
using System.Web.Script.Serialization;
using System.Web.Script.Services;
using System.Web.Services;

namespace DMC_System.iServices.Core.HrO
{
    /// <summary>
    /// Summary description for Object_Employees
    /// </summary>
    [WebService(Namespace = "http://tempuri.org/")]
    [WebServiceBinding(ConformsTo = WsiProfiles.BasicProfile1_1)]
    [System.ComponentModel.ToolboxItem(false)]
    // To allow this Web Service to be called from script, using ASP.NET AJAX, uncomment the following line. 
    [System.Web.Script.Services.ScriptService]
    public class Object_Employees : System.Web.Services.WebService
    {
        string LanguageCode = "en-us";
        string LanguageDirection = "ltr";
        string Hallmark = DMC_System.Properties.Settings.Default.Hallmark;
        iCore.Settings.Languages languages;

        public Object_Employees()
        {
            languages = new iCore.Settings.Languages(Hallmark);
        }
        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "iQID": result = true; break;
                case "iUID": result = true; break;
                case "Name": result = true; break;
                case "Description": result = true; break;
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
                case "iLangName": result = true; break;
                case "iLangDescription": result = true; break;
                case "iAccountQID_Name": result = true; break;
                case "iLangiAccountQID_Name": result = true; break;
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? LocationQID = null;
            if (Data[4].Length != 0)
                LocationQID = new Guid(Data[4]);

            System.Guid? DepartmentQID = null;
            if (Data[5].Length != 0)
                DepartmentQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrO_Object_Employees.GetOrigin(
                   ObjectQID,
                   EmployeeQID,
                   SID,
                   CurrencyQID,
                   LocationQID,
                   DepartmentQID,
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? LocationQID = null;
            if (Data[4].Length != 0)
                LocationQID = new Guid(Data[4]);

            System.Guid? DepartmentQID = null;
            if (Data[5].Length != 0)
                DepartmentQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);
            
            string iMessageText = "";
            System.Data.DataTable dataTable = null;

            try
            {
                dataTable = iHrO_Object_Employees.GetView(
                    ObjectQID,
                   EmployeeQID,
                   SID,
                   CurrencyQID,
                   LocationQID,
                   DepartmentQID,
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
        public string iHrO_Object_Employees_Qry(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);
                    
            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? LocationQID = null;
            if (Data[4].Length != 0)
                LocationQID = new Guid(Data[4]);

            System.Guid? DepartmentQID = null;
            if (Data[5].Length != 0)
                DepartmentQID = new Guid(Data[5]);


            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;


            System.String Top = null;
            if (Data[6].Length != 0)
                Top = Data[6];

            System.String Where = null;
            if (Data[7].Length != 0)
                Where = Data[7];

            System.String Keyword = null;
            if (Data[8].Length != 0)
                Keyword = Data[8];

            System.String Order = null;
            if (Data[9].Length != 0)
                Order = Data[9];

            System.Data.DataRow iAcc;
            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);

            try
            {
                iHrO_Object_Employees.iHrO_Object_Employees_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    EmployeeQID,
                    SID,
                    CurrencyQID,
                    LocationQID,
                    DepartmentQID,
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
                #region iHrO_Object_Employees_Fn_Count  
                TotalRecordsNo = iHrO_Object_Employees.iHrO_Object_Employees_Fn_Count(ObjectQID,EmployeeQID,SID);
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
                #region iHrO_Object_Employees_Sp_Qry_Count  
                iHrO_Object_Employees.iHrO_Object_Employees_Sp_Qry_Count(
                                     ref iAffectedRowsNo,
                                     iSession,
                                     iLang,
                                     ref iProcess,
                                     ObjectQID,
                                     EmployeeQID,
                                     SID,
                                     CurrencyQID,
                                     LocationQID,
                                     DepartmentQID,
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


            foreach (System.Data.DataRow dr in iHrO_Object_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Object_Employees.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                    string fielddata = formatDataType.GetValue(dr[dc.ColumnName]);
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
        [Obsolete]
        public string iHrO_Object_Employees_Ins(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.DateTime? DateFrom = DateTime.Now;
            if (Data[3].Length != 0)
                DateFrom = Convert.ToDateTime(Data[3]);

            System.DateTime? DateTo = null;
            if (Data[4].Length != 0)
                DateTo = Convert.ToDateTime(Data[4]);

            System.Decimal? Value = null;
            if (Data[5].Length != 0)
                Value = Convert.ToDecimal(Data[5]);

            System.Decimal? LocalValue = null;
            if (Data[6].Length != 0)
                LocalValue = Convert.ToDecimal(Data[6]);

            System.Guid? CurrencyQID = null;
            if (Data[7].Length != 0)
                CurrencyQID = new Guid(Data[7]);

            System.Guid? LocationQID = null;
            if (Data[8].Length != 0)
                LocationQID = new Guid(Data[8]);

            System.Guid? DepartmentQID = null;
            if (Data[9].Length != 0)
                DepartmentQID = new Guid(Data[9]);

            System.Boolean? OutOfService = null;
            if (Data[10].Length != 0)
                OutOfService = Convert.ToBoolean(Data[10]);

            System.Guid? iAccountQID = null;

            System.String iEntry = HttpContext.Current.User.Identity.Name;

            System.DateTime? iEntryTime = DateTime.Now;

            System.String iEntrySystem = "iHrO-Multi-Transfer";

            System.String iEntryDevice =
                HttpContext.Current.Request.ServerVariables["REMOTE_HOST"];

            System.String iUser = UserName;

            System.Int32? iMessage = null;
            System.String iMessageText = null;
            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);

            try
            {
                iHrO_Object_Employees.iHrO_Object_Employees_Sp_Ins(
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    EmployeeQID,
                    ref SID,
                    DateFrom,
                    DateTo,
                    Value,
                    LocalValue,
                    CurrencyQID,
                    LocationQID,
                    DepartmentQID,
                    OutOfService,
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
            result += Get_iHrO_Object_Employees_Qry(ObjectQID,EmployeeQID,SID);
            result += "\n}";
            return result;
        }

        string Get_iHrO_Object_Employees_Qry(System.Guid? ObjectQID, System.Guid? EmployeeQID, System.Int16? SID)
        {
            string result = "";

            languages.ReadCookies(out this.LanguageCode, out this.LanguageDirection);
            #region Paramater
            System.Int32 iAffectedRowsNo = 0;
            System.Guid? iSession = null;
            System.String iLang = this.LanguageCode;
            System.Int32? iProcess = null;
            System.Guid? CurrencyQID = null;
            System.Guid? LocationQID = null;
            System.Guid? DepartmentQID = null;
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
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion


            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);

            try
            {
                iHrO_Object_Employees.iHrO_Object_Employees_Sp_Qry(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                     ObjectQID,
                    EmployeeQID,
                    SID,
                    CurrencyQID,
                    LocationQID,
                    DepartmentQID,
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


            foreach (System.Data.DataRow dr in iHrO_Object_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Object_Employees.Columns)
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
        public string iHrO_Object_Employees_upd(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? ObjectQIDOld = null;
            if (Data[1].Length != 0)
                ObjectQIDOld = new Guid(Data[1]);

            System.Guid? EmployeeQID = null;
            if (Data[2].Length != 0)
                EmployeeQID = new Guid(Data[2]);

            System.Guid? EmployeeQIDOld = null;
            if (Data[3].Length != 0)
                EmployeeQID = new Guid(Data[3]);

            System.Int16? SID = null;
            if (Data[4].Length != 0)
                SID = Convert.ToInt16(Data[4]);

            System.Int16? SIDOld = null;
            if (Data[5].Length != 0)
                SIDOld = Convert.ToInt16(Data[5]);

            System.DateTime? DateFrom = null;
            if (Data[6].Length != 0)
                DateFrom = Convert.ToDateTime(Data[6]);

            System.DateTime? DateTo = null;
            if (Data[6].Length != 0)
                DateTo = Convert.ToDateTime(Data[6]);

            System.Decimal? Value = null;
            if (Data[7].Length != 0)
                Value = Convert.ToDecimal(Data[7]);

            System.Decimal? LocalValue = null;
            if (Data[8].Length != 0)
                LocalValue = Convert.ToDecimal(Data[8]);

            System.Guid? CurrencyQID = null;
            if (Data[9].Length != 0)
                CurrencyQID = new Guid(Data[9]);

            System.Guid? LocationQID = null;
            if (Data[10].Length != 0)
                LocationQID = new Guid(Data[10]);

            System.Guid? DepartmentQID = null;
            if (Data[11].Length != 0)
                DepartmentQID = new Guid(Data[11]);

            System.Boolean? OutOfService = null;
            if (Data[12].Length != 0)
                OutOfService = Convert.ToBoolean(Data[12]);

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
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);

            try
            {
                iHrO_Object_Employees.iHrO_Object_Employees_Sp_Upd(
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    ObjectQIDOld,
                    EmployeeQID,
                    EmployeeQIDOld,
                    SID,
                    SIDOld,
                    DateFrom,
                    DateTo,
                    Value,
                    LocalValue,
                    CurrencyQID,
                    LocationQID,
                    DepartmentQID,
                    OutOfService,
                    iAccountQID,
                    iModify,
                    iModifyTime,
                    iModifySystem,
                    iModifyDevice,
                    iUser,
                    ref iMessage,
                    ref iMessageText);

                iMessageText = "Number of effected rows is " + iHrO_Object_Employees.Rows.Count.ToString();
            }
            catch (Exception e)
            {
                result = "{\"iClass\":\"Danger\", \"iMessage\":\"" + e.Message + "\"}";
                return result;
            }


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Get_iHrO_Object_Employees_Qry(ObjectQID, EmployeeQID, SID);
            result += "\n}";
            return result;

        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrO_Object_Employees_del(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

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
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            //iAccountQID = (Guid)iAcc["iQID"];
            #endregion

            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);

            try
            {
                iHrO_Object_Employees.iHrO_Object_Employees_Sp_Del(
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    EmployeeQID,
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


            foreach (System.Data.DataRow dr in iHrO_Object_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Object_Employees.Columns)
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

        public string iHrO_Object_Employees_Qry_Count(string[] Credential, string[] Data)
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

            System.Guid? ObjectQID = null;
            if (Data[0].Length != 0)
                ObjectQID = new Guid(Data[0]);

            System.Guid? EmployeeQID = null;
            if (Data[1].Length != 0)
                EmployeeQID = new Guid(Data[1]);

            System.Int16? SID = null;
            if (Data[2].Length != 0)
                SID = Convert.ToInt16(Data[2]);

            System.Guid? CurrencyQID = null;
            if (Data[3].Length != 0)
                CurrencyQID = new Guid(Data[3]);

            System.Guid? LocationQID = null;
            if (Data[4].Length != 0)
                LocationQID = new Guid(Data[4]);

            System.Guid? DepartmentQID = null;
            if (Data[5].Length != 0)
                DepartmentQID = new Guid(Data[5]);

            System.Guid? iAccountQID = null;
            System.String iUser = UserName;
            System.Int32? iMessage = null;
            System.String iMessageText = null;

            System.String Where = null;
            if (Data[6].Length != 0)
                Where = Data[6];

            System.String Keyword = null;
            if (Data[7].Length != 0)
                Keyword = Data[7];

            System.Int32? NoOfRecords = null;

            System.Data.DataRow iAcc;

            if (HttpContext.Current.Session["iAcc"] == null)
            {
                result = "{\"iClass\":\"Warning\", \"iiHrO_Object_Employeesion\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
            }
            iAccountQID = (Guid)iAcc["iQID"];
            #endregion
            iCore.HR.HrO.iHrO_Object_Employees iHrO_Object_Employees = new iCore.HR.HrO.iHrO_Object_Employees(Hallmark);
            
            try
            {
                iHrO_Object_Employees.iHrO_Object_Employees_Sp_Qry_Count(
                    ref iAffectedRowsNo,
                    iSession,
                    iLang,
                    ref iProcess,
                    ObjectQID,
                    EmployeeQID,
                    SID,
                    CurrencyQID,
                    LocationQID,
                    DepartmentQID,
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

            foreach (System.Data.DataRow dr in iHrO_Object_Employees.Rows)
            {
                row = new Dictionary<string, string>();

                foreach (System.Data.DataColumn dc in iHrO_Object_Employees.Columns)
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

    }
}
