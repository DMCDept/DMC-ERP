using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace DMC_System.iCode
{
    public class FormatDataType
    {

        System.Type DataType;
        System.Data.DataColumn Field;

        public FormatDataType()
        {

        }

        public FormatDataType(System.Data.DataColumn field)
        {
            Field = field;
            SelectDataType();
        }

        public string GetValue(object Value)
        {
            string result = "";
            result = GetValue(Field, Value);
            return result;
        }

        public string GetValue(System.Data.DataColumn field, object Value)
        {
            string result = "";
            Field = field;
            SelectDataType();

            if (Value == null || Value == DBNull.Value)
                return result;

            switch (DataType.ToString())
            {
                case "System.Decimal":
                    result =  ((decimal)Value).ToString("N3");
                    break;
                case "System.DateTime":
                    result = ((DateTime)Value).ToString("yyyy-MM-dd");
                    break;
                default:
                    result = Value.ToString();
                    break;
            }


            return result;
        }

        public string GetDecimalValue(object Value, byte Format)
        {
            string result = "";

            if (Value == null || Value == DBNull.Value)
                return result;
            string F = "N" + Format.ToString();
            result = System.Convert.ToDecimal(Value).ToString(F);

            return result;
        }        
        
        public string GetDecimalValueN2(object Value, byte Format)
        {
            string result = "";

            if (Value == null || Value == DBNull.Value)
                return result;
            //string F = "F2" + Format.ToString();
            result = System.Convert.ToDecimal(Value).ToString("N2");

            return result;
        }

        public string GetDecimalValueF2(object Value, byte Format)
        {
            string result = "";

            if (Value == null || Value == DBNull.Value)
                return result;
            //string F = "F2" + Format.ToString();
            result = System.Convert.ToDecimal(Value).ToString("F2");

            return result;
        }
        public string GetDateTimeValue(object Value)
        {
            string result = "";

            if (Value == null || Value == DBNull.Value)
                return result;
            result = ((DateTime)Value).ToString("yyyy-MM-dd hh:mm:ss");

            return result;
        }

        public string GetDateYearMonthValue(object Value)
        {
            string result = "";

            if (Value == null || Value == DBNull.Value)
                return result;
            result = ((DateTime)Value).ToString("yyyy-MM");

            return result;
        }

        public string GeTimeSpanValue(object  Value)
        {
            string result = "";

            if (Value == null || Value == DBNull.Value)
                return result;
            result = ((TimeSpan)Value).ToString("hh\\:mm\\:ss");
            return result;
        }

        public string GetDateValue(object Value)
        {
            string result = "";

            if (Value == null || Value == DBNull.Value)
                return result;
            result = ((DateTime)Value).ToString("yyyy-MM-dd");

            return result;
        }

        void SelectDataType()
        {
            DataType = Field.DataType;
        }

    }
}