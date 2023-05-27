using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Security;
using System.Web.Script.Services;
using System.Web.Services;
using System.ServiceModel.Web;
using System.Web.Script.Serialization;

namespace DMC_System.iServices.Core.HrS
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

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrS_Employee_Elements_Presently_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Guid? CurrencyQID = null;
            if (Data[2].Length != 0)
                CurrencyQID = new Guid(Data[2]);

            System.DateTime? elemDate = null;
            if (Data[3].Length != 0)
                elemDate = Convert.ToDateTime(Data[3]);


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
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.HrS.iHrS_Employee_Elements employee_Elements = new iCore.HrS.iHrS_Employee_Elements(Hallmark);
            System.Data.DataTable elem = new System.Data.DataTable();
            #region employee_Elements
            try
            {
                #region iHrS_Employee_Elements_Presently_Sp_Qry  
                elem = employee_Elements.iHrS_Employee_Elements_Presently_Sp_DT_Qry(
             ref iAffectedRowsNo,
             iSession,
             iLang,
             ref iProcess,
             EmployeeQID,
             ElementQID,
             CurrencyQID,
             DateTime.Now,
             iAccountQID,
             iUser,
             ref iMessage,
             ref iMessageText,
             Top,
             Where,
             Keyword,
             Order);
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


            foreach (System.Data.DataRow dr in elem.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in elem.Columns)
                {
                    if (!AcceptPresently(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        datastring = System.Convert.ToDateTime(data).ToString("yyyy-MM-dd HH:mm:ss");
                    }
                    else if (dc.ColumnName == "Date")
                    {
                        datastring = System.Convert.ToDateTime(data).ToString("yyyy-MM-dd");
                    }
                    else if (dc.ColumnName.Contains("Before") || dc.ColumnName.Contains("After") || dc.ColumnName.Contains("Late") || dc.ColumnName.Contains("Early") || dc.ColumnName.Contains("Real"))
                    {
                        datastring = DateTime.Today.Add((TimeSpan)data).ToString("HH:mm tt");
                    }
                    else if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        [WebMethod(EnableSession = true)]
        [WebInvoke(Method = "POST", ResponseFormat = WebMessageFormat.Json)]
        [ScriptMethod(ResponseFormat = ResponseFormat.Json, UseHttpGet = false)]
        public string iHrS_Employee_Elements_Sp_Qry(string[] Credential, string[] Data)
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

            System.Guid? EmployeeQID = null;
            if (Data[0].Length != 0)
                EmployeeQID = new Guid(Data[0]);

            System.Guid? ElementQID = null;
            if (Data[1].Length != 0)
                ElementQID = new Guid(Data[1]);

            System.Int32? SID = null;
            if (Data[2] != null && Data[2].Length != 0)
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
                result = "{\"iClass\":\"Warning\", \"iAction\":\"Redirect\", \"iMessage\":\"Please select account first\"}";
                return result;
            }
            else
            {
                iAcc = (System.Data.DataRow)HttpContext.Current.Session["iAcc"];
                iAccountQID = (Guid)iAcc["iQID"];
            }
            #endregion

            iCore.HrS.iHrS_Employee_Elements employee_Elements = new iCore.HrS.iHrS_Employee_Elements(Hallmark);
            System.Data.DataTable elem = new System.Data.DataTable();
            #region employee_Elements
            try
            {
                #region iHrS_Employee_Elements_Sp_Qry  
                elem = employee_Elements.iHrS_Employee_Elements_Sp_DT_Qry(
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


            foreach (System.Data.DataRow dr in elem.Rows)
            {
                row = new Dictionary<string, string>();
                byte Dec = 0;

                foreach (System.Data.DataColumn dc in elem.Columns)
                {
                    if (!Accept(dc.ColumnName))
                        continue;

                    object data = dr[dc.ColumnName];
                    string datastring = "";
                    if (dc.ColumnName == "Decimal")
                        Dec = System.Convert.ToByte(data);

                    if (dc.ColumnName == "DateTime")
                    {
                        datastring = System.Convert.ToDateTime(data).ToString("yyyy-MM-dd HH:mm:ss");
                    }
                    else if (dc.ColumnName == "StartDate" || dc.ColumnName == "EndDate")
                    {
                        datastring = System.Convert.ToDateTime(data).ToString("yyyy-MM-dd");
                    }
                    //else if (dc.ColumnName.Contains("Before") || dc.ColumnName.Contains("After") || dc.ColumnName.Contains("Late") || dc.ColumnName.Contains("Early") || dc.ColumnName.Contains("Real"))
                    //{
                    //    datastring = DateTime.Today.Add((TimeSpan)data).ToString("HH:mm tt");
                    //}
                    else if (dc.ColumnName.Contains("Value") || dc.ColumnName.Contains("Balance") || dc.ColumnName.Contains("Quantity") || dc.ColumnName.Contains("OnHand"))
                    {
                        iCode.FormatDataType formatDataType = new iCode.FormatDataType(dc);
                        datastring = formatDataType.GetDecimalValue(data, Dec);
                    }
                    else
                        datastring = data.ToString();


                    row.Add(dc.ColumnName, datastring);
                }

                rows.Add(row);
            }
            #endregion


            result = "{\"iClass\":\"Success\", \"iMessage\":\"" + iMessageText + "\",\n";
            result += "\"iData\":";
            result += Js.Serialize(rows);
            result += "\n}";

            return result;
        }

        bool AcceptPresently(string name)
        {
            bool result = false;
            switch (name)
            {
                case "EmployeeQID": result = true; break;
                case "EmployeeQID_ContactQID_FullName": result = true; break;
                case "EmployeeQID_ContactQID_Name": result = true; break;
                case "ElementQID": result = true; break;
                case "ElementQID_Name": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "Stopped": result = true; break;
                case "Canceled": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "ElementQID_Impact": result = true; break;

                default: result = false; break;
            }
            return result;
        }

        bool Accept(string name)
        {
            bool result = false;
            switch (name)
            {
                case "EmployeeQID": result = true; break;
                case "EmployeeQID_Name": result = true; break;
                case "ElementQID": result = true; break;
                case "ElementQID_Name": result = true; break;
                case "SID": result = true; break;
                case "StartDate": result = true; break;
                case "EndDate": result = true; break;
                case "Formula": result = true; break;
                case "CurrencyQID": result = true; break;
                case "CurrencyQID_Name": result = true; break;
                case "Value": result = true; break;
                case "LocalValue": result = true; break;
                case "Balance": result = true; break;
                case "LocalBalance": result = true; break;
                case "Stopped": result = true; break;
                case "Canceled": result = true; break;
                case "Notes": result = true; break;
                case "ElementQID_Impact": result = true; break;

                default: result = false; break;
            }
            return result;
        }
    }
}
